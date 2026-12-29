import { useEffect, useState } from 'react'
import { Link } from 'wouter'

// Shown once, after the visitor has had a moment with the page. "Leave me out"
// is honored on every later visit by the small script in index.html.
const KEY = 'cookie-consent'

export default function CookieBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY)) return
    } catch {
      return
    }
    const open = () => {
      setShow(true)
      done()
    }
    const onScroll = () => scrollY > innerHeight * 1.6 && open()
    const id = setTimeout(open, 9000)
    const done = () => {
      clearTimeout(id)
      removeEventListener('scroll', onScroll)
    }
    addEventListener('scroll', onScroll, { passive: true })
    return done
  }, [])

  if (!show) return null
  const answer = (value: 'accepted' | 'declined') => {
    try {
      localStorage.setItem(KEY, value)
    } catch {
      /* ignore */
    }
    setShow(false)
  }

  return (
    <section className="notice" aria-label="Cookies and visit counts">
      <p>
        No ad cookies. We just count visits, without names.{' '}
        <Link href="/privacy" className="link">
          Privacy
        </Link>
      </p>
      <div className="flex gap-2">
        <button type="button" className="btn !min-h-10 !px-4 !py-1 !text-[0.9375rem]" onClick={() => answer('accepted')}>
          That’s fine
        </button>
        <button
          type="button"
          className="btn btn-yellow !min-h-10 !px-4 !py-1 !text-[0.9375rem]"
          onClick={() => answer('declined')}
        >
          Leave me out
        </button>
      </div>
    </section>
  )
}
