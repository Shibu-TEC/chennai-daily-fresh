/**
 * File Upload Middleware with Validation
 * PHASE 2: Secure file upload handling
 * 
 * Validates:
 * - File size (max 5MB)
 * - MIME types (only image/jpeg, image/png, image/webp)
 * - Rejects dangerous file types (.exe, .zip, .svg, .html, etc.)
 */

import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { Request, Response, NextFunction } from 'express';

// ── Configuration ──────────────────────────────────────────────────────────────
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
];

const BLOCKED_EXTENSIONS = [
  '.exe', '.bat', '.cmd', '.com', '.msi', // Executables
  '.zip', '.rar', '.7z', '.tar', '.gz', // Archives
  '.svg', '.html', '.htm', '.js', '.jsx', '.tsx', '.ts', // Web files
  '.php', '.asp', '.aspx', '.jsp', '.py', '.pl', // Scripts
  '.dll', '.so', '.dylib', '.o', // Libraries
  '.scr', '.vbs', '.pif', '.app', // Scripts/apps
];

const BLOCKED_MIME_TYPES = [
  'application/x-executable',
  'application/x-msdownload',
  'application/x-msdos-program',
  'application/x-rar-compressed',
  'application/zip',
  'application/x-7z-compressed',
  'text/html',
  'application/x-javascript',
  'text/javascript',
  'application/javascript',
  'application/x-sh',
  'text/x-shellscript',
  'application/x-py',
  'text/x-python',
];

// ── Storage Configuration ──────────────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(process.cwd(), 'server', 'uploads');
    
    // Create directory if it doesn't exist
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Generate unique filename with timestamp and random string
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext);
    
    // Sanitize filename: remove special characters, limit length
    const sanitizedName = name
      .replace(/[^a-zA-Z0-9-_]/g, '_')
      .slice(0, 50);
    
    cb(null, `${sanitizedName}-${uniqueSuffix}${ext}`);
  },
});

// ── File Filter ────────────────────────────────────────────────────────────────
const fileFilter = (
  req: Express.Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  // Check MIME type
  if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    return cb(
      new Error(`Invalid file type. Only ${ALLOWED_MIME_TYPES.join(', ')} are allowed.`)
    );
  }

  // Check against blocked MIME types
  if (BLOCKED_MIME_TYPES.includes(file.mimetype)) {
    return cb(new Error('This file type is not allowed for security reasons.'));
  }

  // Check file extension
  const ext = path.extname(file.originalname).toLowerCase();
  if (BLOCKED_EXTENSIONS.includes(ext)) {
    return cb(new Error(`File type "${ext}" is not allowed for security reasons.`));
  }

  // Check filename for suspicious patterns
  const filename = file.originalname.toLowerCase();
  if (
    filename.includes('..') ||
    filename.includes('/') ||
    filename.includes('\\') ||
    filename.startsWith('.')
  ) {
    return cb(new Error('Invalid filename. Suspicious path detected.'));
  }

  cb(null, true);
};

// ── Main Upload Middleware ─────────────────────────────────────────────────────
export const uploadMiddleware = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 1,
  },
});

// ── Specialized Upload Middleware for Multiple Files ───────────────────────────
export const multiUploadMiddleware = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 10, // Max 10 files at once
  },
});

// ── Profile Picture Upload (Single Image, Optimized) ──────────────────────────
export const profilePictureMiddleware = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024, // 2MB for profile pics
    files: 1,
  },
}).single('profilePicture');

// ── Product Image Upload (Single Image) ────────────────────────────────────────
export const productImageMiddleware = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 1,
  },
}).single('productImage');

// ── Gallery Upload (Multiple Images) ───────────────────────────────────────────
export const galleryUploadMiddleware = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 5,
  },
}).array('gallery', 5);

// ── Error Handling Middleware ──────────────────────────────────────────────────
export const uploadErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({
        error: `File too large. Maximum size is ${MAX_FILE_SIZE / (1024 * 1024)}MB.`,
      });
    }
    if (err.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({
        error: 'Too many files. Please upload fewer files.',
      });
    }
    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      return res.status(400).json({
        error: 'Unexpected file field.',
      });
    }
  }

  if (err && err.message) {
    return res.status(400).json({
      error: err.message,
    });
  }

  next(err);
};

// ── Helper: Validate uploaded file after middleware ──────────────────────────────
export const validateUploadedFile = (file: Express.Multer.File | undefined) => {
  if (!file) {
    return { valid: false, error: 'No file uploaded' };
  }

  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: 'File exceeds maximum size' };
  }

  if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    return { valid: false, error: 'File type not allowed' };
  }

  return { valid: true, file };
};

// ── Helper: Delete uploaded file (for cleanup) ─────────────────────────────────
export const deleteUploadedFile = (filePath: string): boolean => {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Error deleting file ${filePath}:`, error);
    return false;
  }
};

// ── Helper: Get file size in human readable format ────────────────────────────
export const getHumanReadableFileSize = (bytes: number): string => {
  const units = ['B', 'KB', 'MB', 'GB'];
  let size = bytes;
  let unitIndex = 0;

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }

  return `${size.toFixed(2)} ${units[unitIndex]}`;
};

// ── Helper: Validate image dimensions (optional check after upload) ────────────
export const validateImageDimensions = async (
  filePath: string,
  options?: { minWidth?: number; minHeight?: number; maxWidth?: number; maxHeight?: number }
): Promise<{ valid: boolean; dimensions?: { width: number; height: number }; error?: string }> => {
  try {
    // For image validation, you would typically use sharp or similar
    // This is a placeholder that returns success
    // In production, integrate with sharp: const image = sharp(filePath); const metadata = await image.metadata();
    return { valid: true };
  } catch (error: any) {
    return { valid: false, error: error.message };
  }
};
