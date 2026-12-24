import { Router, Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'

const router = Router()

const sign = (user: any) => jwt.sign(
  { id: user.id, username: user.username, role: user.role },
  (process.env.JWT_SECRET || process.env.JWT_ACCESS_SECRET) as string,
  { expiresIn: '7d' }
)

const setCookie = (res: Response, token: string) => res.cookie('token', token, {
  httpOnly: true, sameSite: 'lax', maxAge: 7 * 24 * 60 * 60 * 1000
})

const userShape = (u: any) => ({
  id: u.id, username: u.username, email: u.email,
  first_name: u.first_name, last_name: u.last_name,
  phone: u.phone, role: u.role, is_staff: u.is_staff,
  created_at: u.created_at
})

// POST /api/auth/login — same for all users (admin + customers)
router.post('/login', async (req: Request, res: Response) => {
  const { username, email, password } = req.body
  const loginId = username || email
  if (!loginId || !password) return res.status(400).json({ error: 'Username/email and password required' })
  try {
    const { rows } = await query(
      'SELECT * FROM users WHERE (username = $1 OR email = $1) LIMIT 1',
      [loginId]
    )
    const user = rows[0]
    if (!user) return res.status(401).json({ error: 'Invalid username or password.' })

    const valid = await bcrypt.compare(password, user.password)
    if (!valid) return res.status(401).json({ error: 'Invalid username or password.' })

    const token = sign(user)
    setCookie(res, token)
    res.json({ ...userShape(user), token })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/auth/register
router.post('/register', async (req: Request, res: Response) => {
  const { username, email, password, first_name = '', last_name = '', phone = '' } = req.body
  if (!username || !email || !password) return res.status(400).json({ error: 'Username, email and password required' })
  try {
    const { rows: existing } = await query(
      'SELECT id FROM users WHERE username=$1 OR email=$2 LIMIT 1', [username, email]
    )
    if (existing.length) return res.status(400).json({ error: 'Username or email already exists' })

    const hash = await bcrypt.hash(password, 10)
    const { rows } = await dualWrite(`
      INSERT INTO users (username, email, password, first_name, last_name, phone, role, is_active, is_staff, is_superuser, created_at, updated_at, can_comment, date_joined)
      VALUES ($1,$2,$3,$4,$5,$6,'buyer',true,false,false,NOW(),NOW(),true,NOW()) RETURNING *`,
      [username, email, hash, first_name, last_name, phone]
    )
    const user = rows[0]
    setCookie(res, sign(user))
    res.status(201).json(userShape(user))
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/auth/logout
router.post('/logout', (req: Request, res: Response) => {
  res.clearCookie('token')
  res.json({ detail: 'Logged out' })
})

// GET /api/auth/me (returns 200 { authenticated: false } when guest to avoid console 401 noise)
router.get('/me', async (req: Request, res: Response) => {
  try {
    const token = req.cookies?.token || req.headers.authorization?.replace('Bearer ', '')
    if (!token) return res.json({ authenticated: false, user: null })
    const decoded: any = jwt.verify(token, (process.env.JWT_SECRET || process.env.JWT_ACCESS_SECRET) as string)
    const { rows } = await query('SELECT * FROM users WHERE id=$1 LIMIT 1', [decoded.id])
    if (!rows[0]) return res.json({ authenticated: false, user: null })
    res.json(userShape(rows[0]))
  } catch {
    res.json({ authenticated: false, user: null })
  }
})

// GET /api/auth/seed-admin — resets admin password, visit once then ignore
router.get('/seed-admin', async (req: Request, res: Response) => {
  // Development only: never reachable on a live server
  if (process.env.NODE_ENV !== 'development') return res.status(404).json({ error: 'Not found' })
  try {
    const hash = await bcrypt.hash('Shibu@123', 10)
    const { rowCount } = await query(
      "UPDATE users SET password=$1, role='admin' WHERE username='admin'",
      [hash]
    )
    if (rowCount === 0) {
      // Create admin if doesn't exist
      await dualWrite(`
        INSERT INTO users (username, email, password, first_name, role, can_comment, created_at, updated_at)
        VALUES ('admin','admin@thevillagefreshmeat.in',$1,'Admin','admin',true,NOW(),NOW())
        ON CONFLICT (username) DO UPDATE SET password=$1, role='admin'`,
        [hash]
      )
    }
    res.json({ ok: true, message: 'Admin password set to Shibu@123' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})


// POST /api/auth/google — verify Google ID token, create/login user
router.post('/google', async (req: Request, res: Response) => {
  const { credential } = req.body
  if (!credential) return res.status(400).json({ error: 'No credential provided' })
  try {
    // Verify the Google ID token by calling Google's tokeninfo endpoint
    const r = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${credential}`)
    const info: any = await r.json()
    if (!r.ok || info.error) return res.status(401).json({ error: 'Invalid Google token' })
    if (info.aud !== process.env.GOOGLE_CLIENT_ID) return res.status(401).json({ error: 'Token audience mismatch' })

    const { email, name, given_name, picture, sub: google_id } = info
    const username = email.split('@')[0].replace(/[^a-z0-9_]/gi, '_').toLowerCase()

    // Find or create user
    let { rows } = await query('SELECT * FROM users WHERE email=$1 LIMIT 1', [email])
    let user = rows[0]

    if (!user) {
      // Create new user
      const { rows: newRows } = await dualWrite(
        `INSERT INTO users (username, email, password, first_name, role, is_active, can_comment, created_at, updated_at, date_joined)
         VALUES ($1,$2,$3,$4,'buyer',true,true,NOW(),NOW(),NOW()) RETURNING *`,
        [username, email, '', given_name || name || username]
      )
      user = newRows[0]
    }

    setCookie(res, sign(user))
    res.json(userShape(user))
  } catch (e: any) {
    res.status(500).json({ error: e.message })
  }
})

// POST /api/auth/forgot-password — send reset OTP via email
router.post('/forgot-password', async (req: Request, res: Response) => {
  const { email } = req.body
  if (!email) return res.status(400).json({ error: 'Email required' })
  try {
    const { rows } = await query('SELECT id, first_name, username FROM users WHERE email=$1 LIMIT 1', [email])
    if (!rows.length) {
      // Don't reveal whether email exists — always return success
      return res.json({ ok: true, message: 'If this email is registered, you will receive a reset link.' })
    }
    const user = rows[0]
    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000) // 15 minutes

    // Store OTP (upsert)
    await dualWrite(
      `INSERT INTO password_resets (user_id, otp, expires_at) VALUES ($1,$2,$3)
       ON CONFLICT (user_id) DO UPDATE SET otp=$2, expires_at=$3, created_at=NOW()`,
      [user.id, otp, expiresAt]
    )

    // Send via email
    const { rows: cfg } = await query('SELECT * FROM email_config LIMIT 1').catch(() => ({ rows: [] }))
    if (cfg[0]?.email_host_user && cfg[0]?.email_host_password) {
      try {
        const nodemailer = require('nodemailer')
        const t = nodemailer.createTransport({ host: cfg[0].email_host, port: cfg[0].email_port, secure: false, auth: { user: cfg[0].email_host_user, pass: cfg[0].email_host_password } })
        await t.sendMail({
          from: `"The Village Fresh Meat Shop" <${cfg[0].email_host_user}>`,
          to: email,
          subject: 'Password Reset OTP — The Village Fresh Meat',
          html: `<div style="font-family:sans-serif;max-width:480px;margin:auto;padding:24px">
            <h2 style="color:#15803d">Password Reset</h2>
            <p>Hi ${user.first_name || user.username},</p>
            <p>Your password reset OTP is:</p>
            <div style="font-size:2.5rem;font-weight:800;letter-spacing:8px;color:#15803d;text-align:center;padding:20px;background:#f0fdf4;border-radius:12px;margin:16px 0">${otp}</div>
            <p style="color:#888;font-size:12px">This OTP expires in 15 minutes. If you didn't request this, ignore this email.</p>
          </div>`
        })
      } catch (e: any) { console.warn('[ForgotPassword] Email failed:', e.message) }
    }

    res.json({ ok: true, message: 'If this email is registered, you will receive an OTP.' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/auth/reset-password — verify OTP and set new password
router.post('/reset-password', async (req: Request, res: Response) => {
  const { email, otp, new_password } = req.body
  if (!email || !otp || !new_password) return res.status(400).json({ error: 'email, otp and new_password required' })
  if (new_password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' })
  try {
    const { rows: users } = await query('SELECT id FROM users WHERE email=$1 LIMIT 1', [email])
    if (!users.length) return res.status(400).json({ error: 'Invalid request' })
    const userId = users[0].id

    const { rows: resets } = await query(
      'SELECT * FROM password_resets WHERE user_id=$1 AND otp=$2 AND expires_at > NOW()',
      [userId, otp]
    )
    if (!resets.length) return res.status(400).json({ error: 'Invalid or expired OTP' })

    const hashed = await bcrypt.hash(new_password, 10)
    await dualWrite('UPDATE users SET password=$1, updated_at=NOW() WHERE id=$2', [hashed, userId])
    await dualWrite('DELETE FROM password_resets WHERE user_id=$1', [userId])

    res.json({ ok: true, message: 'Password reset successfully. Please login.' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/auth/refresh — refresh JWT token (extend session)
router.post('/refresh', auth, async (req: Request, res: Response) => {  try {
    const { rows } = await query('SELECT * FROM users WHERE id=$1 LIMIT 1', [(req as any).user.id])
    if (!rows[0]) return res.status(404).json({ error: 'User not found' })
    const token = sign(rows[0])
    setCookie(res, token)
    res.json({ ok: true, token })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/auth/change-password — change own password (requires login)
router.post('/change-password', auth, async (req: Request, res: Response) => {  const { currentPassword, newPassword } = req.body
  if (!currentPassword || !newPassword) return res.status(400).json({ error: 'currentPassword and newPassword required' })
  if (newPassword.length < 8) return res.status(400).json({ error: 'New password must be at least 8 characters' })
  try {
    const { rows } = await query('SELECT * FROM users WHERE id=$1 LIMIT 1', [(req as any).user.id])
    const user = rows[0]
    if (!user) return res.status(404).json({ error: 'User not found' })

    const valid = await bcrypt.compare(currentPassword, user.password)
    if (!valid) return res.status(400).json({ error: 'Current password is incorrect' })

    const hashed = await bcrypt.hash(newPassword, 10)
    await dualWrite('UPDATE users SET password=$1, updated_at=NOW() WHERE id=$2', [hashed, (req as any).user.id])

    res.json({ ok: true, message: 'Password updated successfully' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
