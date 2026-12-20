import multer, { StorageEngine, FileFilterCallback } from 'multer'
import path from 'path'
import fs from 'fs'
import { v2 as cloudinary } from 'cloudinary'
import { Request } from 'express'
import 'dotenv/config'

// ── Cloudinary config (backup only — optional) ────────────────────────────────
if (process.env.CLOUDINARY_CLOUD_NAME) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key:    process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  })
}

// ── Local disk storage (PRIMARY) ──────────────────────────────────────────────
const UPLOADS_ROOT = path.join(__dirname, '../../uploads')

function makeStorage(subfolder: string): StorageEngine {
  // Validate subfolder to prevent path traversal
  const safeSubfolder = subfolder.replace(/[^a-zA-Z0-9_\-\/]/g, '')
  const dir = path.join(UPLOADS_ROOT, safeSubfolder)
  if (!path.resolve(dir).startsWith(path.resolve(UPLOADS_ROOT))) {
    throw new Error('Invalid upload subfolder')
  }
  fs.mkdirSync(dir, { recursive: true })

  return multer.diskStorage({
    destination: (req: Request, file: Express.Multer.File, cb: (error: Error | null, destination: string) => void) => cb(null, dir),
    filename: (req: Request, file: Express.Multer.File, cb: (error: Error | null, filename: string) => void) => {
      // Sanitize extension from user-supplied filename
      const ALLOWED_EXTS = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg']
      const rawExt = path.extname((file.originalname || '').replace(/[^a-zA-Z0-9._-]/g, '')).toLowerCase()
      const ext = ALLOWED_EXTS.includes(rawExt) ? rawExt : '.jpg'
      cb(null, safeSubfolder.replace(/\/$/, '') + '_' + Date.now() + ext)
    }
  })
}

const uploadProduct = multer({
  storage: makeStorage('products/'),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
    const allowed = /^image\/(jpeg|png|webp|gif|svg\+xml)$/
    if (allowed.test(file.mimetype)) cb(null, true)
    else cb(new Error('Only image files are allowed'))
  }
})

const uploadCategory = multer({
  storage: makeStorage('categories/'),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
    const allowed = /^image\/(jpeg|png|webp|gif|svg\+xml)$/
    if (allowed.test(file.mimetype)) cb(null, true)
    else cb(new Error('Only image files are allowed'))
  }
})

/**
 * backupToCloudinary(localFilePath, folder)
 * Fire-and-forget — never awaited, never blocks a response.
 * Returns the Cloudinary public_id via callback so caller can store it.
 */
function backupToCloudinary(localFilePath: string, folder: string, onDone?: (err: any, publicId?: string, secureUrl?: string) => void) {
  if (!process.env.CLOUDINARY_CLOUD_NAME) return  // Cloudinary not configured — skip

  cloudinary.uploader.upload(localFilePath, {
    folder: `thevillagefreshmeat/${folder}`,
    use_filename: true,
    unique_filename: false,
    overwrite: true,
    transformation: [{ quality: 'auto', fetch_format: 'webp' }]
  })
  .then((result: any) => {
    if (onDone) onDone(null, result.public_id, result.secure_url)
  })
  .catch((err: any) => {
    console.warn('[Cloudinary backup failed]', err.message)
    if (onDone) onDone(err)
  })
}

/**
 * deleteLocalImage(filename, subfolder)
 * Deletes from local disk. Called on product/category delete or image replace.
 */
function deleteLocalImage(filename: string, subfolder?: string) {
  if (!filename) return
  const safeFilename = path.basename(filename)
  const safeSubfolder = (subfolder || '').replace(/[^a-zA-Z0-9_\-\/]/g, '')
  const filePath = path.resolve(UPLOADS_ROOT, safeSubfolder, safeFilename)
  // Verify resolved path is within uploads root
  if (!filePath.startsWith(path.resolve(UPLOADS_ROOT))) return
  fs.unlink(filePath, (err) => {
    if (err && (err as NodeJS.ErrnoException).code !== 'ENOENT') console.warn('[Local delete failed]', err.message)
  })
}

/**
 * deleteCloudinaryBackup(publicId)
 * Async cleanup of Cloudinary backup — fire-and-forget.
 */
function deleteCloudinaryBackup(publicId: string) {
  if (!publicId || !process.env.CLOUDINARY_CLOUD_NAME) return
  cloudinary.uploader.destroy(publicId).catch((e: any) =>
    console.warn('[Cloudinary backup delete failed]', e.message)
  )
}

export {
  uploadProduct,
  uploadCategory,
  backupToCloudinary,
  deleteLocalImage,
  deleteCloudinaryBackup,
  UPLOADS_ROOT
}
