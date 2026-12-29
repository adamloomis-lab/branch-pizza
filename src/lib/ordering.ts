// Is online ordering switched on at the register right now? The shop turns it on
// and off itself, so the site asks (through /api/ordering) and never sends a
// hungry person to a page that can't take the order.
import { useSyncExternalStore } from 'react'

export type Ordering = 'unknown' | 'on' | 'off'
// Calling always works, so that's what the button says until the register answers.
let state: Ordering = 'off'
let asked = false
const subs = new Set<() => void>()

function ask() {
  if (asked) return
  asked = true
  fetch('/api/ordering')
    .then((r) => (r.ok ? r.json() : null))
    .then((d: { online?: boolean } | null) => {
      state = typeof d?.online === 'boolean' ? (d.online ? 'on' : 'off') : 'unknown'
      subs.forEach((f) => f())
    })
    .catch(() => {
      state = 'unknown' // couldn't ask: show both ways to order
      subs.forEach((f) => f())
    })
}

export const useOrdering = (): Ordering =>
  useSyncExternalStore(
    (cb) => {
      subs.add(cb)
      ask()
      return () => subs.delete(cb)
    },
    () => state,
    () => 'off',
  )
