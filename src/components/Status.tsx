import { useEffect, useState } from 'react'
import { hours } from '../data/site'
import { computeStatus, dayAt, restaurantNow, upcomingSpecials, type Status } from '../lib/openStatus'

// null until the browser knows the time, so the prebuilt page never shows a
// stale "open" to anyone.
export function useStatus(): Status | null {
  const [status, setStatus] = useState<Status | null>(null)
  useEffect(() => {
    const tick = () => setStatus(computeStatus())
    tick()
    const id = setInterval(tick, 30_000)
    return () => clearInterval(id)
  }, [])
  return status
}

export function statusLine(s: Status | null): string {
  if (!s) return 'Open seven days a week'
  if (s.kind === 'closing') return `Closing soon, at ${s.closes}`
  if (s.kind === 'open') return `Open until ${s.closes}`
  if (s.when === 'today') return `Opening today at ${s.opens}`
  return `Closed now. Back ${s.when === 'tomorrow' ? 'tomorrow' : s.when} at ${s.opens}`
}

export const StatusLine = () => <>{statusLine(useStatus())}</>

export function HolidayNote({ className }: { className?: string }) {
  const [list, setList] = useState<ReturnType<typeof upcomingSpecials>>([])
  useEffect(() => setList(upcomingSpecials()), [])
  if (!list.length) return null
  return (
    <ul className={className}>
      {list.map((d) => (
        <li key={d.label}>
          <strong>{d.label}</strong> ({d.name}): {d.text === 'closed' ? 'we’re closed' : `open ${d.text}`}
        </li>
      ))}
    </ul>
  )
}

export function Hours() {
  const [today, setToday] = useState<number | null>(null)
  useEffect(() => setToday(dayAt(restaurantNow().iso).dow), [])
  const week = [1, 2, 3, 4, 5, 6, 0]
  return (
    <table className="hours">
      <caption className="sr-only">Regular hours</caption>
      <tbody>
        {week.map((dow) => {
          const day = hours.find((h) => h.dow === dow)
          return (
            <tr key={dow} data-today={today === dow ? '' : undefined}>
              <th scope="row">
                {day?.day}
                {today === dow && <span className="sr-only"> (today)</span>}
              </th>
              <td>{day?.time}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
