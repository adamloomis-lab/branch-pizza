import { useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import { Route, Switch, Router, useLocation } from 'wouter'
import Seo from './components/Seo'
import Header, { PhoneBar } from './components/Header'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import Home from './pages/Home'
import Menu from './pages/Menu'
import About from './pages/About'
import Contact from './pages/Contact'
import Careers from './pages/Careers'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Accessibility from './pages/Accessibility'
import NotFound from './pages/NotFound'

function Shell() {
  const [location] = useLocation()
  const first = useRef(true)

  // New page: go to the top (or to the item named after the #) and hand keyboard
  // and screen-reader users the new content.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    const target = id ? document.getElementById(id) : null
    if (target) requestAnimationFrame(() => target.scrollIntoView())
    else if (!first.current) window.scrollTo(0, 0)
    if (!first.current) document.getElementById('main-content')?.focus({ preventScroll: true })
    first.current = false
  }, [location])

  return (
    <>
      <a href="#main-content" className="skip">
        Skip to the good part
      </a>
      <Seo path={location} />
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/menu" component={Menu} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          <Route path="/careers" component={Careers} />
          <Route path="/privacy" component={Privacy} />
          <Route path="/terms" component={Terms} />
          <Route path="/accessibility" component={Accessibility} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <PhoneBar />
      <CookieBanner />
    </>
  )
}

// Pages open from the middle, like the two halves of the pie.
type Nav = (to: string, options?: { replace?: boolean; state?: unknown }) => void
const around = (navigate: Nav, to: string, options?: { replace?: boolean; state?: unknown }) => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || still || to.split('#')[0] === window.location.pathname) {
    navigate(to, options)
    return
  }
  document.startViewTransition(() => flushSync(() => navigate(to, options)))
}

export default function App({ ssrPath }: { readonly ssrPath?: string }) {
  return (
    <Router ssrPath={ssrPath} aroundNav={around as never}>
      <Shell />
    </Router>
  )
}
