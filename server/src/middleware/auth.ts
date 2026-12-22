import jwt from 'jsonwebtoken'
import { Request, Response, NextFunction } from 'express'

function auth(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.token || req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ error: 'Not authenticated' })
  try {
    (req as any).user = jwt.verify(token, (process.env.JWT_SECRET || process.env.JWT_ACCESS_SECRET) as string)
    next()
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' })
  }
}

export { auth }
