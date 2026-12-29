// Shared restaurant clock. Everything is computed on SUNBURY's time
// (America/New_York), whatever time zone the visitor is in, and one-off days in
// `specialDays` (holidays) win over the regular week.
import { hours, hoursRanges, hoursTimezone, specialDays, type SpecialDay } from '../data/site'

type Range = { open: number; close: number }
type Day = { iso: string; dow: number; range: Range | null; special?: SpecialDay }

export type Status =
  | { kind: 'open'; closes: string }
  | { kind: 'closing'; closes: string }
  | { kind: 'closed'; when: string; opens: string }

export function fmt(mins: number): string {
  const h24 = Math.floor(mins / 60)
  const m = mins % 60
  const h = h24 % 12 === 0 ? 12 : h24 % 12
  const ampm = h24 < 12 ? 'AM' : 'PM'
  // \u00a0 keeps "9 PM" from splitting across two lines
  return m === 0 ? `${h}\u00a0${ampm}` : `${h}:${String(m).padStart(2, '0')}\u00a0${ampm}`
}

export function restaurantNow(now = new Date()): { iso: string; mins: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: hoursTimezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0'
  return {
    iso: `${get('year')}-${get('month')}-${get('day')}`,
    mins: Number(get('hour')) * 60 + Number(get('minute')),
  }
}

// The day `offset` days after an ISO calendar date, with its real hours.
export function dayAt(iso: string, offset = 0): Day {
  const d = new Date(`${iso}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + offset)
  const key = d.toISOString().slice(0, 10)
  const dow = d.getUTCDay()
  const special = specialDays[key]
  return { iso: key, dow, special, range: special ? special.hours : (hoursRanges[dow] ?? null) }
}

export function computeStatus(now = new Date()): Status {
  const { iso, mins } = restaurantNow(now)
  const today = dayAt(iso).range
  if (today && mins >= today.open && mins < today.close) {
    const closes = fmt(today.close)
    return today.close - mins <= 45 ? { kind: 'closing', closes } : { kind: 'open', closes }
  }
  if (today && mins < today.open) return { kind: 'closed', when: 'today', opens: fmt(today.open) }
  for (let i = 1; i <= 8; i++) {
    const day = dayAt(iso, i)
    if (day.range) {
      const name = hours.find((h) => h.dow === day.dow)?.day ?? ''
      return { kind: 'closed', when: i === 1 ? 'tomorrow' : name, opens: fmt(day.range.open) }
    }
  }
  return { kind: 'closed', when: '', opens: '' }
}

// Holiday hours worth mentioning: today through the next `days` days.
export function upcomingSpecials(now = new Date(), days = 10) {
  const { iso } = restaurantNow(now)
  const out: { name: string; label: string; text: string }[] = []
  for (let i = 0; i <= days; i++) {
    const day = dayAt(iso, i)
    if (!day.special) continue
    out.push({
      name: hours.find((h) => h.dow === day.dow)?.day ?? '',
      label: day.special.label,
      text: day.range ? `${fmt(day.range.open)} to ${fmt(day.range.close)}` : 'closed',
    })
  }
  return out
}
