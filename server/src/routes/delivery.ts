import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'

const router = Router()

function parseDeliveryDays(raw: any): number[] {
  if (!raw) return [0, 1, 2, 3, 4, 5, 6]
  const dayMap: Record<string, number> = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 }
  if (Array.isArray(raw)) {
    return raw.map((x: any) => typeof x === 'number' ? x : (dayMap[String(x).slice(0, 3).toLowerCase()] ?? Number(x))).filter((n) => !Number.isNaN(n))
  }
  const str = String(raw).trim()
  if (str.startsWith('[')) {
    try { return parseDeliveryDays(JSON.parse(str)) } catch {}
  }
  return str.split(',').filter(Boolean).map((x) => {
    const t = x.trim().toLowerCase().slice(0, 3)
    return dayMap[t] !== undefined ? dayMap[t] : Number(x)
  }).filter((n) => !Number.isNaN(n))
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

// GET /api/delivery/settings — public, returns delivery schedule & radius config
router.get('/settings', async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM delivery_settings LIMIT 1')
    if (!rows.length) {
      return res.json({
        delivery_days: '0,1,2,3,4,5,6',
        delivery_time_start: '07:00',
        delivery_time_end: '20:00',
        cutoff_time: '19:30',
        cutoff_message: 'Order before 7:30 PM for same-day fresh meat delivery',
        holiday_dates: '',
        store_area_name: 'Chennai Main Shop',
        store_lat: 13.0827,
        store_lng: 80.2707,
        max_delivery_km: 10,
        out_of_range_message: 'Sorry, fresh meat delivery is currently available only within 10 km of our shop.',
        service_zones: [],
      })
    }
    const row = rows[0]
    const daysArr = parseDeliveryDays(row.delivery_days)
    res.json({
      ...row,
      delivery_days: daysArr.join(','),
      store_lat: row.store_lat ?? 13.0827,
      store_lng: row.store_lng ?? 80.2707,
      max_delivery_km: row.max_delivery_km ?? 10,
      service_zones: Array.isArray(row.service_zones)
        ? row.service_zones
        : (() => { try { return JSON.parse(row.service_zones || '[]') } catch { return [] } })(),
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/delivery/settings — admin, update delivery schedule, store coordinates, km radius & service zones
router.post('/settings', auth, async (req: Request, res: Response) => {
  try {
    const {
      delivery_days,
      delivery_time_start = '07:00',
      delivery_time_end = '20:00',
      cutoff_time = '19:30',
      cutoff_message = '',
      holiday_dates = '',
      store_area_name = 'Main Shop',
      store_lat,
      store_lng,
      max_delivery_km,
      out_of_range_message = '',
      service_zones = [],
    } = req.body

    const normalizedDays = parseDeliveryDays(delivery_days).join(',')
    const zonesJson = JSON.stringify(Array.isArray(service_zones) ? service_zones : [])
    const latNum = store_lat !== undefined && store_lat !== '' ? Number(store_lat) : 13.0827
    const lngNum = store_lng !== undefined && store_lng !== '' ? Number(store_lng) : 80.2707
    const kmNum = max_delivery_km !== undefined && max_delivery_km !== '' ? Number(max_delivery_km) : 10

    const existing = await query('SELECT id FROM delivery_settings LIMIT 1')
    if (existing.rows.length) {
      await dualWrite(
        `UPDATE delivery_settings
         SET delivery_days=$1, delivery_time_start=$2, delivery_time_end=$3, cutoff_time=$4,
             cutoff_message=$5, holiday_dates=$6, store_area_name=$7, store_lat=$8, store_lng=$9,
             max_delivery_km=$10, out_of_range_message=$11, service_zones=$12::jsonb, updated_at=NOW()
         WHERE id=$13`,
        [normalizedDays, delivery_time_start, delivery_time_end, cutoff_time, cutoff_message,
         holiday_dates, store_area_name, latNum, lngNum, kmNum, out_of_range_message, zonesJson, existing.rows[0].id]
      )
    } else {
      await dualWrite(
        `INSERT INTO delivery_settings
          (delivery_days, delivery_time_start, delivery_time_end, cutoff_time, cutoff_message,
           holiday_dates, store_area_name, store_lat, store_lng, max_delivery_km, out_of_range_message, service_zones)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12::jsonb)`,
        [normalizedDays, delivery_time_start, delivery_time_end, cutoff_time, cutoff_message,
         holiday_dates, store_area_name, latNum, lngNum, kmNum, out_of_range_message, zonesJson]
      )
    }
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// GET /api/delivery/next-dates — public, returns next 14 delivery dates
router.get('/next-dates', async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM delivery_settings LIMIT 1')
    const settings: any = rows[0] || { delivery_days: '0,1,2,3,4,5,6', cutoff_time: '19:30', holiday_dates: '' }

    const deliveryDays = parseDeliveryDays(settings.delivery_days)
    const holidays = String(settings.holiday_dates || '').split(',').filter(Boolean)
    const cutoffHour = parseInt(String(settings.cutoff_time || '19:30').split(':')[0] || '19')

    const now = new Date()
    const currentHour = now.getHours()
    const dates: any[] = []

    for (let i = 0; i < 14; i++) {
      const d = new Date()
      d.setDate(d.getDate() + i)
      const dayOfWeek = d.getDay()
      const dateStr = d.toISOString().split('T')[0]

      const isDeliveryDay = deliveryDays.includes(dayOfWeek)
      const isHoliday = holidays.includes(dateStr)
      const isPastCutoff = i === 0 && currentHour >= cutoffHour

      dates.push({
        date: dateStr,
        day: dayOfWeek,
        dayName: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dayOfWeek],
        dateNum: d.getDate(),
        available: isDeliveryDay && !isHoliday && !isPastCutoff,
        isToday: i === 0,
        isTomorrow: i === 1,
        isHoliday,
      })
    }

    res.json({
      dates,
      nextAvailable: dates.find(d => d.available),
      settings: {
        delivery_time_start: settings.delivery_time_start || '07:00',
        delivery_time_end: settings.delivery_time_end || '20:00',
        cutoff_time: settings.cutoff_time || '19:30',
        cutoff_message: settings.cutoff_message || '',
      },
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// GET /api/delivery/check-range?lat=xx&lng=yy — public, checks customer coordinates against Store + extra Service Zones
router.get('/check-range', async (req: Request, res: Response) => {
  try {
    const { lat, lng } = req.query as any
    if (!lat || !lng) return res.json({ in_range: true, distance_km: 0, max_km: 10 })

    const custLat = parseFloat(lat)
    const custLng = parseFloat(lng)
    if (Number.isNaN(custLat) || Number.isNaN(custLng)) {
      return res.json({ in_range: true, distance_km: 0, max_km: 10 })
    }

    const { rows } = await query(
      'SELECT store_area_name, store_lat, store_lng, max_delivery_km, out_of_range_message, service_zones FROM delivery_settings LIMIT 1'
    )
    if (!rows.length) return res.json({ in_range: true, distance_km: 0, max_km: 10 })

    const settings = rows[0]
    const primaryLat = parseFloat(settings.store_lat ?? 13.0827)
    const primaryLng = parseFloat(settings.store_lng ?? 80.2707)
    const primaryMaxKm = parseFloat(settings.max_delivery_km ?? 10)
    const extraZones: any[] = Array.isArray(settings.service_zones)
      ? settings.service_zones
      : (() => { try { return JSON.parse(settings.service_zones || '[]') } catch { return [] } })()

    const allCenters = [
      { name: settings.store_area_name || 'Main Shop', lat: primaryLat, lng: primaryLng, radius_km: primaryMaxKm },
      ...extraZones
        .filter((z: any) => z && !Number.isNaN(parseFloat(z.lat)) && !Number.isNaN(parseFloat(z.lng)))
        .map((z: any) => ({
          name: z.name || 'Service Area',
          lat: parseFloat(z.lat),
          lng: parseFloat(z.lng),
          radius_km: parseFloat(z.radius_km || primaryMaxKm),
        })),
    ]

    let bestMatch: any = null
    for (const c of allCenters) {
      const dist = haversineKm(c.lat, c.lng, custLat, custLng)
      const ok = dist <= c.radius_km
      if (!bestMatch || (ok && !bestMatch.in_range) || (ok === bestMatch.in_range && dist < bestMatch.distance)) {
        bestMatch = { ...c, distance: dist, in_range: ok }
      }
    }

    const distRounded = Math.round(bestMatch.distance * 10) / 10
    res.json({
      in_range: bestMatch.in_range,
      distance_km: distRounded,
      max_km: bestMatch.radius_km,
      nearest_zone: bestMatch.name,
      message: bestMatch.in_range
        ? `Delivering from ${bestMatch.name} (${distRounded} km away · within ${bestMatch.radius_km} km radius)`
        : (settings.out_of_range_message || `You are far away (${distRounded} km from ${bestMatch.name}). We deliver surrounding ${bestMatch.name} (${bestMatch.radius_km} km radius) — please enter that area's pincode.`),
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// GET /api/delivery/check-pincode?pincode=600015 — geocode 6-digit Indian pincode and check delivery radius
router.get('/check-pincode', async (req: Request, res: Response) => {
  try {
    const pincode = String(req.query.pincode || '').trim()
    if (!/^\d{6}$/.test(pincode)) {
      return res.status(400).json({ error: 'Please enter a valid 6-digit pincode' })
    }

    const geoRes = await fetch(
      `https://nominatim.openstreetmap.org/search?postalcode=${encodeURIComponent(pincode)}&country=India&format=json&addressdetails=1&limit=1`,
      { headers: { 'User-Agent': 'ChennaiDailyFresh/1.0' } }
    )
    const geoJson: any = await geoRes.json().catch(() => [])
    if (!Array.isArray(geoJson) || !geoJson.length) {
      return res.status(404).json({ error: `Could not locate pincode ${pincode}. Please check and try again.` })
    }

    const custLat = parseFloat(geoJson[0].lat)
    const custLng = parseFloat(geoJson[0].lon)
    const areaLabel = String(geoJson[0].display_name || pincode)
    const addrObj = geoJson[0].address || {}
    const detectedCity = String(addrObj.city || addrObj.town || addrObj.state_district || '')
    const detectedState = String(addrObj.state || '')

    const { rows } = await query(
      'SELECT store_area_name, store_lat, store_lng, max_delivery_km, service_zones FROM delivery_settings LIMIT 1'
    )
    const settings: any = rows[0] || {}
    const primaryLat = parseFloat(settings.store_lat ?? 13.0827)
    const primaryLng = parseFloat(settings.store_lng ?? 80.2707)
    const primaryMaxKm = parseFloat(settings.max_delivery_km ?? 10)
    const extraZones: any[] = Array.isArray(settings.service_zones)
      ? settings.service_zones
      : (() => { try { return JSON.parse(settings.service_zones || '[]') } catch { return [] } })()

    const allCenters = [
      { name: settings.store_area_name || 'Main Shop', lat: primaryLat, lng: primaryLng, radius_km: primaryMaxKm },
      ...extraZones
        .filter((z: any) => z && !Number.isNaN(parseFloat(z.lat)) && !Number.isNaN(parseFloat(z.lng)))
        .map((z: any) => ({
          name: z.name || 'Service Area',
          lat: parseFloat(z.lat),
          lng: parseFloat(z.lng),
          radius_km: parseFloat(z.radius_km || primaryMaxKm),
        })),
    ]

    let bestMatch: any = null
    for (const c of allCenters) {
      const dist = haversineKm(c.lat, c.lng, custLat, custLng)
      const ok = dist <= c.radius_km
      if (!bestMatch || (ok && !bestMatch.in_range) || (ok === bestMatch.in_range && dist < bestMatch.distance)) {
        bestMatch = { ...c, distance: dist, in_range: ok }
      }
    }

    const distRounded = Math.round(bestMatch.distance * 10) / 10
    res.json({
      pincode,
      in_range: bestMatch.in_range,
      distance_km: distRounded,
      max_km: bestMatch.radius_km,
      nearest_zone: bestMatch.name,
      lat: Number(custLat.toFixed(6)),
      lng: Number(custLng.toFixed(6)),
      area_label: areaLabel,
      city: detectedCity,
      state: detectedState,
      message: bestMatch.in_range
        ? `Pincode ${pincode} is ${distRounded} km from ${bestMatch.name} (within ${bestMatch.radius_km} km radius)`
        : `Pincode ${pincode} is ${distRounded} km from ${bestMatch.name} — outside our ${bestMatch.radius_km} km delivery radius.`,
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
