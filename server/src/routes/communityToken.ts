/**
 * Community Token Exchange
 * 
 * When a The Village Fresh Meat user clicks "Community", this generates a short-lived
 * signed token that the Buildinblocz community server can verify.
 * 
 * Flow:
 * 1. User is logged into The Village Fresh Meat (has valid JWT cookie)
 * 2. Frontend calls GET /api/auth/community-token
 * 3. Server generates a signed token (60s TTL) with user info
 * 4. Frontend redirects to buildinblocz.com/communities/thevillagefreshmeat?token=xxx
 * 5. Buildinblocz verifies token using the shared COMMUNITY_SECRET
 */

import { Router, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { query } from '../db'
import { auth } from '../middleware/auth'

const router = Router()

// Shared secret between The Village Fresh Meat and Buildinblocz for community token exchange
// Must be the same value in both .env files
const COMMUNITY_SECRET = process.env.COMMUNITY_SECRET || 'buildinblocz-community-exchange-secret'

// GET /api/auth/community-token — generate token for community redirect
router.get('/community-token', auth, async (req: Request, res: Response) => {
  try {
    // Get full user info from DB
    const { rows } = await query('SELECT * FROM users WHERE id=$1 LIMIT 1', [(req as any).user.id])
    const user = rows[0]
    if (!user) return res.status(404).json({ error: 'User not found' })

    // Generate a short-lived community token (60 seconds)
    const communityToken = jwt.sign(
      {
        id: user.id,
        name: user.first_name || user.username,
        email: user.email,
        phone: user.phone || '',
        avatar: null,
        source: 'thevillagefreshmeat', // identifies which app issued the token
      },
      COMMUNITY_SECRET,
      { expiresIn: '60s' }
    )

    res.json({ token: communityToken })
  } catch (e: any) {
    res.status(500).json({ error: 'Failed to generate community token' })
  }
})

export default router
