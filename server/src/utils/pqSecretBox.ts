import crypto from 'crypto'
import { ml_kem768 } from '@noble/post-quantum/ml-kem.js'

// Encryption at rest for secrets stored in the database (the Razorpay key secret in payment_settings).
//
// Format "enc:v3:" + base64( u16 kemCiphertextLen | kemCiphertext | iv[12] | authTag[16] | ciphertext )
//   AES-256-GCM key = HKDF-SHA256( ikm = ML-KEM-768 shared secret || SHA-256(ENCRYPTION_KEY) )
//   Secure as long as EITHER ML-KEM-768 (post-quantum) OR the classical key stays unbroken.
//
// Keys (set in the server environment, never in the repo or the database):
//   ENCRYPTION_KEY            classical key material (any strong random string)
//   ENCRYPTION_PQ_PRIVATE_KEY base64 of the 2400-byte ML-KEM-768 secret key
//
// Pure JavaScript (@noble/post-quantum), so it runs on the Node 20 base image.

const PREFIX = 'enc:v3:'
const INFO = Buffer.from('village-secretbox-v3')

function classicalKey(): Buffer {
  return crypto.createHash('sha256').update(process.env.ENCRYPTION_KEY || '').digest()
}

function pqSecretKey(): Uint8Array | null {
  const raw = process.env.ENCRYPTION_PQ_PRIVATE_KEY
  if (!raw) return null
  const key = new Uint8Array(Buffer.from(raw, 'base64'))
  return key.length === 2400 ? key : null
}

// True only when both keys are present. Callers fall back to storing plaintext (with a warning) otherwise.
export function encryptionReady(): boolean {
  return !!process.env.ENCRYPTION_KEY && pqSecretKey() !== null
}

export function isEncrypted(value: unknown): value is string {
  return typeof value === 'string' && value.startsWith(PREFIX)
}

function deriveKey(shared: Uint8Array): Buffer {
  const ikm = Buffer.concat([Buffer.from(shared), classicalKey()])
  return Buffer.from(crypto.hkdfSync('sha256', ikm, Buffer.alloc(0), INFO, 32))
}

export function encryptSecret(plain: string): string {
  if (!plain) return ''
  const sk = pqSecretKey()
  if (!sk) throw new Error('ENCRYPTION_PQ_PRIVATE_KEY is not set')
  const pk = ml_kem768.getPublicKey(sk)
  const { cipherText: kemCt, sharedSecret } = ml_kem768.encapsulate(pk)
  const iv = crypto.randomBytes(12)
  const cipher = crypto.createCipheriv('aes-256-gcm', deriveKey(sharedSecret), iv)
  const enc = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()])
  const tag = cipher.getAuthTag()
  const len = Buffer.alloc(2)
  len.writeUInt16BE(kemCt.length)
  return PREFIX + Buffer.concat([len, Buffer.from(kemCt), iv, tag, enc]).toString('base64')
}

export function decryptSecret(value: string): string {
  if (!value) return ''
  if (!isEncrypted(value)) return value // legacy plaintext, returned unchanged
  const sk = pqSecretKey()
  if (!sk || !process.env.ENCRYPTION_KEY) throw new Error('Encryption keys are not configured')
  const buf = Buffer.from(value.slice(PREFIX.length), 'base64')
  const kemLen = buf.readUInt16BE(0)
  const kemCt = new Uint8Array(buf.subarray(2, 2 + kemLen))
  const rest = buf.subarray(2 + kemLen)
  const shared = ml_kem768.decapsulate(kemCt, sk)
  const decipher = crypto.createDecipheriv('aes-256-gcm', deriveKey(shared), rest.subarray(0, 12))
  decipher.setAuthTag(rest.subarray(12, 28))
  return Buffer.concat([decipher.update(rest.subarray(28)), decipher.final()]).toString('utf8')
}
