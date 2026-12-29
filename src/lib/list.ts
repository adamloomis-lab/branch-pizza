// "Your list": what you're planning to order, with a running total. It lives in
// this browser tab only and is never sent anywhere.
import { useSyncExternalStore } from 'react'

export type Line = { id: string; name: string; detail: string; price: number; qty: number; more?: 'half' | 'toppings' }
const KEY = 'branch-list'
const EMPTY: Line[] = []
let lines: Line[] = EMPTY
let loaded = false
const subs = new Set<() => void>()

function load() {
  if (loaded) return
  loaded = true
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? '[]')
    if (Array.isArray(saved) && saved.length) lines = saved
  } catch {
    /* start empty */
  }
}
function set(next: Line[]) {
  lines = next
  try {
    sessionStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* private mode: keep it in memory */
  }
  subs.forEach((f) => f())
}

export const addLine = (l: Omit<Line, 'qty'>) =>
  set(
    lines.some((x) => x.id === l.id)
      ? lines.map((x) => (x.id === l.id ? { ...x, qty: x.qty + 1 } : x))
      : [...lines, { ...l, qty: 1 }],
  )
export const changeQty = (id: string, by: number) =>
  set(lines.map((x) => (x.id === id ? { ...x, qty: x.qty + by } : x)).filter((x) => x.qty > 0))
export const clearList = () => set(EMPTY)
export const total = (ls: Line[]) => ls.reduce((n, l) => n + l.price * l.qty, 0)
export const count = (ls: Line[]) => ls.reduce((n, l) => n + l.qty, 0)
export const money = (n: number) => `$${n.toFixed(2)}`

export const useList = (): Line[] =>
  useSyncExternalStore(
    (cb) => {
      subs.add(cb)
      if (!loaded) {
        load()
        cb()
      }
      return () => subs.delete(cb)
    },
    () => lines,
    () => EMPTY,
  )

/** Names stay typed with a plain ' because the price sync matches on them. Show the curly one. */
export const nice = (name: string) => name.replace(/'/g, '’')
