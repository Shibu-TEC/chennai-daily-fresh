import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'

const router = Router()

// ── ACCESS LOGS ───────────────────────────────────────────────────────────────
router.get('/access-logs', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query(
      'SELECT * FROM admin_access_logs ORDER BY created_at DESC LIMIT 200'
    )
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})

router.delete('/access-logs', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    await dualWrite('DELETE FROM admin_access_logs WHERE created_at < NOW() - INTERVAL \'30 days\'', [])
    res.json({ ok: true, message: 'Logs older than 30 days cleared' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── IP BLACKLIST ──────────────────────────────────────────────────────────────
router.get('/ip-blacklist', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM ip_blacklist ORDER BY created_at DESC')
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})

router.post('/ip-blacklist', auth, async (req: Request, res: Response) => {
  try {
    const { ip_address, reason } = req.body
    if (!ip_address) return res.status(400).json({ error: 'IP address required' })
    // Basic IPv4/IPv6 validation
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$|^([0-9a-fA-F:]+)$/
    if (!ipRegex.test(ip_address)) return res.status(400).json({ error: 'Invalid IP address format' })
    const { rows } = await dualWrite(
      'INSERT INTO ip_blacklist (ip_address, reason) VALUES ($1,$2) ON CONFLICT (ip_address) DO UPDATE SET reason=$2 RETURNING *',
      [ip_address, reason || '']
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.delete('/ip-blacklist/:id', auth, async (req: Request, res: Response) => {
  try {
    await dualWrite('DELETE FROM ip_blacklist WHERE id=$1', [req.params.id])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── SECURITY ALERTS ───────────────────────────────────────────────────────────
router.get('/alerts', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query(
      'SELECT * FROM security_alerts ORDER BY created_at DESC LIMIT 200'
    )
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})

router.post('/alerts', auth, async (req: Request, res: Response) => {
  try {
    const { alert_type, message, severity = 'low', ip_address } = req.body
    const { rows } = await dualWrite(
      'INSERT INTO security_alerts (alert_type, message, severity, ip_address) VALUES ($1,$2,$3,$4) RETURNING *',
      [alert_type, message, severity, ip_address || null]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.patch('/alerts/:id/resolve', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await dualWrite(
      'UPDATE security_alerts SET is_resolved=true, resolved_at=NOW() WHERE id=$1 RETURNING *',
      [req.params.id]
    )
    if (!rows.length) return res.status(404).json({ error: 'Alert not found' })
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.delete('/alerts/:id', auth, async (req: Request, res: Response) => {
  try {
    await dualWrite('DELETE FROM security_alerts WHERE id=$1', [req.params.id])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── SUMMARY STATS ─────────────────────────────────────────────────────────────
router.get('/summary', auth, async (req: Request, res: Response) => {
  try {
    const [logs, blacklist, alerts] = await Promise.all([
      query('SELECT COUNT(*) FROM admin_access_logs').catch(() => ({ rows: [{ count: 0 }] })),
      query('SELECT COUNT(*) FROM ip_blacklist').catch(() => ({ rows: [{ count: 0 }] })),
      query("SELECT COUNT(*) FROM security_alerts WHERE is_resolved=false").catch(() => ({ rows: [{ count: 0 }] })),
    ])
    res.json({
      access_log_count: Number(logs.rows[0].count),
      blacklisted_ips: Number(blacklist.rows[0].count),
      open_alerts: Number(alerts.rows[0].count),
    })
  } catch (e: any) { res.json({ access_log_count: 0, blacklisted_ips: 0, open_alerts: 0 }) }
})

export default router
