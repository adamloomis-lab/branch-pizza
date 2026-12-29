import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'wouter'
import { MapPin, Phone, ShoppingBag, UtensilsCrossed, X } from 'lucide-react'
import { company } from '../data/site'
import { useOrdering } from '../lib/ordering'
import { OrderButton, Wordmark } from './ui'
import { HolidayNote, StatusLine } from './Status'

const nav = [
  { href: '/menu', label: 'Menu' },
  { href: '/about', label: 'Our story' },
  { href: '/contact', label: 'Find us' },
  { href: '/careers', label: 'Jobs' },
]

export default function Header() {
  const [loc] = useLocation()
  const sheet = useRef<HTMLDialogElement>(null)
  const here = (h: string) => (loc.replace(/\/$/, '') === h ? 'page' : undefined)
  useEffect(() => sheet.current?.close(), [loc])
  const close = () => sheet.current?.close()

  return (
    <>
      <header className="site-head on-dark">
        <div className="wrap">
          <Link href="/" className="logo" aria-label="Branch Pizza home">
            <Wordmark />
          </Link>
          <nav className="head-nav" aria-label="Main">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={here(n.href)}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="head-act">
            <a href={company.phoneHref} className="head-phone">
              {company.phone}
            </a>
            <OrderButton />
          </div>
          <button
            type="button"
            className="burger"
            onClick={() => sheet.current?.showModal()}
            aria-haspopup="dialog"
          >
            Menu and more
            <i aria-hidden="true" />
          </button>
        </div>
      </header>

      <dialog ref={sheet} className="sheet" aria-label="Site menu">
        <div className="sheet-top">
          <Wordmark className="h-9 w-auto" />
          <button type="button" className="round" onClick={close} aria-label="Close menu">
            <X size={22} strokeWidth={3} aria-hidden="true" />
          </button>
        </div>
        <div className="px-[var(--gutter)] pb-10 pt-6">
          <nav className="sheet-links" aria-label="Site">
            <Link href="/" onClick={close} aria-current={loc === '/' ? 'page' : undefined}>
              Home
            </Link>
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={close} aria-current={here(n.href)}>
                {n.label}
              </Link>
            ))}
          </nav>
          <p className="lede mt-8 font-semibold">
            <StatusLine />
          </p>
          <HolidayNote className="mt-2 space-y-1" />
          <div className="on-dark mt-6 grid gap-3">
            <a href={company.phoneHref} className="btn btn-white">
              <Phone size={20} aria-hidden="true" /> {company.phone}
            </a>
            <a href={company.mapsDir} target="_blank" rel="noopener noreferrer" className="btn">
              <MapPin size={20} aria-hidden="true" /> {company.address.street}
            </a>
          </div>
        </div>
      </dialog>
    </>
  )
}

export function PhoneBar() {
  const [loc] = useLocation()
  const off = useOrdering() === 'off'
  return (
    <nav className="bar" aria-label="Quick actions">
      <Link href="/menu" aria-current={loc.startsWith('/menu') ? 'page' : undefined}>
        <UtensilsCrossed size={21} aria-hidden="true" />
        Menu
      </Link>
      <a href={company.mapsDir} target="_blank" rel="noopener noreferrer">
        <MapPin size={21} aria-hidden="true" />
        Directions
      </a>
      {off ? (
        <a href={company.phoneHref} className="bar-order bar-wide">
          <Phone size={21} aria-hidden="true" />
          Call to order
        </a>
      ) : (
        <>
          <a href={company.phoneHref}>
            <Phone size={21} aria-hidden="true" />
            Call
          </a>
          <a href={company.order.online} target="_blank" rel="noopener noreferrer" className="bar-order">
            <ShoppingBag size={21} aria-hidden="true" />
            Order online
          </a>
        </>
      )}
    </nav>
  )
}
