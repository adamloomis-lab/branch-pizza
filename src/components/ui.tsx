import type { ReactNode } from 'react'
import { Link } from 'wouter'
import { company } from '../data/site'
import { useOrdering } from '../lib/ordering'
import { icons, slice, wordmark } from './art'

const Traced = ({ art, className }: { art: { w: number; h: number; d: string }; className?: string }) => (
  <svg viewBox={`0 0 ${art.w} ${art.h}`} fill="currentColor" className={className} aria-hidden="true">
    <path fillRule="evenodd" d={art.d} />
  </svg>
)
export const Wordmark = ({ className }: { className?: string }) => (
  <Traced art={wordmark} className={className} />
)
export const Slice = ({ className }: { className?: string }) => <Traced art={slice} className={className} />
export const LogoMark = ({ className }: { className?: string }) => (
  <img
    src="/images/logo-mark.svg"
    alt="Branch Pizza logo. Still the best in Sunbury. Est. 1977."
    width={1145}
    height={962}
    loading="lazy"
    className={className}
  />
)

// The one main button. Online ordering when the register says it's on, the phone
// when it's off, in the same place and the same size either way.
export function OrderButton({ className = 'btn btn-red' }: { className?: string }) {
  const ordering = useOrdering()
  return ordering === 'off' ? (
    <a href={company.phoneHref} className={`${className} btn-order`}>
      Call to order
    </a>
  ) : (
    <a
      href={company.order.online}
      target="_blank"
      rel="noopener noreferrer"
      className={`${className} btn-order`}
    >
      Order online
    </a>
  )
}

export function To({
  href,
  className = 'btn',
  children,
}: {
  href: string
  className?: string
  children: ReactNode
}) {
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}

const profiles = [
  { key: 'facebook', label: 'Branch Pizza on Facebook', href: company.social.facebook },
  { key: 'google', label: 'Branch Pizza on Google Maps', href: company.mapsListing },
  { key: 'yelp', label: 'Branch Pizza on Yelp', href: company.social.yelp },
  { key: 'tripadvisor', label: 'Branch Pizza on Tripadvisor', href: company.social.tripadvisor },
] as const

export function Profiles() {
  return (
    <ul className="flex flex-wrap gap-3">
      {profiles.map((p) => (
        <li key={p.key}>
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="soc"
            aria-label={`${p.label} (opens in a new tab)`}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
              <path d={icons[p.key]} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
