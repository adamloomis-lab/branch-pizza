import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'wouter'
import { pies, pieSet, pieSrc, type Pie } from '../data/pies'
import { OrderButton } from './ui'
import { StatusLine } from './Status'

type SideState = { n: number; slots: [Pie, Pie] }
type Which = 'l' | 'r'

// The signature: one pizza, two halves, two people. Changing a half turns the new
// pie in from behind like a pan on a turntable, ground color and all. Scrolling
// pulls the two sides apart, cheese and all, on "No debate."
//
// One driver writes two variables on the stage: --lean (how the cut sits) and
// --open (how far apart the halves are). Everything reads those two.
const STRANDS = [
  { y: -0.37, w: 20, max: 0.5, sag: 0.5 },
  { y: -0.24, w: 34, max: 0.86, sag: 0.8 },
  { y: -0.09, w: 16, max: 0.38, sag: 0.4 },
  { y: 0.04, w: 40, max: 1.12, sag: 1 },
  { y: 0.2, w: 22, max: 0.62, sag: 0.6 },
  { y: 0.33, w: 30, max: 0.95, sag: 0.9 },
]

type Pt = [x: number, y: number]
// Smooth closed outline through a top edge and a bottom edge.
function outline(top: Pt[], bottom: Pt[]) {
  const pts = [...top, ...bottom.reverse()]
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i]
    const [nx, ny] = pts[i + 1]
    d += `Q${x.toFixed(1)} ${y.toFixed(1)} ${((x + nx) / 2).toFixed(1)} ${((y + ny) / 2).toFixed(1)}`
  }
  return `${d}L${pts[pts.length - 1].map((v) => v.toFixed(1)).join(' ')}Z`
}

function strandPath(gap: number, D: number, s: (typeof STRANDS)[number]) {
  if (gap < 1) return ''
  const k = D / 720
  const y = s.y * D
  const t = gap / (s.max * D)
  const a = s.w * k
  const reach = gap / 2 + 14 * k
  const N = 14
  if (t < 1) {
    // still holding: fat where it meets the pie, thinning to a thread, sagging
    const thread = Math.max(1.3, a * 0.62 * (1 - t) ** 1.7)
    const drop = gap * 0.13 * s.sag * (0.4 + t)
    const top: Pt[] = []
    const bottom: Pt[] = []
    for (let i = 0; i <= N; i++) {
      const u = (i / N) * 2 - 1
      const half = thread + (a - thread) * Math.abs(u) ** (3 + t * 5)
      const cy = y + drop * (1 - u * u)
      top.push([u * reach, cy - half])
      bottom.push([u * reach, cy + half])
    }
    return outline(top, bottom)
  }
  // let go: each end swings down and shrinks back into its half
  const len = Math.max(0.5, 3.6 - (t - 1) * 7) * a
  const end = (dir: 1 | -1) => {
    const top: Pt[] = []
    const bottom: Pt[] = []
    for (let i = 0; i <= N; i++) {
      const u = i / N
      const x = -dir * reach + dir * (14 * k + len * 0.55 * Math.sin((u * Math.PI) / 2))
      const cy = y + len * u * u
      const tip = Math.sqrt(Math.max(0, 1 - Math.max(0, (u - 0.82) / 0.18) ** 2))
      const half = (a * 0.16 + a * 0.84 * (1 - u) ** 3) * tip
      top.push([x + dir * half * u, cy - half * (1 - u)])
      bottom.push([x - dir * half * u, cy + half * (1 - u)])
    }
    top.unshift([-dir * reach, y - a])
    bottom.unshift([-dir * reach, y + a])
    return outline(top, bottom)
  }
  return end(1) + end(-1)
}

function useDriver(
  hero: React.RefObject<HTMLElement | null>,
  paths: React.RefObject<(SVGPathElement | null)[]>,
) {
  useEffect(() => {
    const el = hero.current
    const stage = el?.querySelector<HTMLElement>('.stage')
    const probe = el?.querySelector<HTMLElement>('.shade')
    if (!el || !stage || !probe || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let seen = true
    let px = 0
    let lean = 0
    let D = probe.offsetWidth
    let lastOpen = -1
    const size = () => {
      D = probe.offsetWidth
      lastOpen = -1
    }
    const base = () => (innerWidth < 1024 ? 11 : 8)
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') px = e.clientX / innerWidth - 0.5
    }
    const frame = (t: number) => {
      const room = el.offsetHeight - stage.offsetHeight
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (room * 0.86)))
      const e = p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2
      const open = e * (innerWidth * 0.5 + D * 0.24)
      const want = Math.sin(t / 2600) * 1.1 + px * 5
      lean += (want - lean) * 0.05
      stage.style.setProperty('--lean', `${(base() + lean * (1 - p)).toFixed(3)}deg`)
      if (Math.abs(open - lastOpen) > 0.2) {
        lastOpen = open
        stage.style.setProperty('--open', `${open.toFixed(1)}px`)
        paths.current?.forEach((path, i) => path?.setAttribute('d', strandPath(open * 2, D, STRANDS[i])))
      }
      raf = seen ? requestAnimationFrame(frame) : 0
    }
    const io = new IntersectionObserver(([x]) => {
      seen = x.isIntersecting
      if (seen && !raf) raf = requestAnimationFrame(frame)
    })
    io.observe(el)
    addEventListener('resize', size)
    addEventListener('pointermove', move, { passive: true })
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      removeEventListener('resize', size)
      removeEventListener('pointermove', move)
    }
  }, [hero, paths])
}

const now = (s: SideState) => s.slots[((s.n % 2) + 2) % 2]

function Side({ which, s, eager }: { which: Which; s: SideState; eager?: boolean }) {
  const turn = { '--n': which === 'l' ? s.n : -s.n } as CSSProperties
  return (
    <div className={`side ${which}`}>
      <div className="hub">
        <div className="disc" style={turn}>
          {s.slots.map((p, i) => (
            <i key={i} className={`slab slot-${i}`} style={{ background: p.ground }} />
          ))}
        </div>
        <i className="shade" />
        <div className="disc" style={turn}>
          {s.slots.map((p, i) =>
            i === 0 || s.n > 0 ? (
              <img
                key={i}
                className={`half slot-${i}`}
                src={pieSrc(p.id, 800)}
                srcSet={pieSet(p.id)}
                sizes="(max-width: 1023px) 95vw, 48vw"
                width={1200}
                height={1200}
                alt=""
                fetchPriority={eager && i === 0 ? 'high' : undefined}
              />
            ) : null,
          )}
        </div>
      </div>
    </div>
  )
}

function Picks({ which, current, onPick }: { which: Which; current: Pie; onPick: (p: Pie) => void }) {
  return (
    <fieldset>
      <legend className="sr-only">{which === 'l' ? 'Pick your half' : 'Pick their half'}</legend>
      <div className="picks">
        {pies.map((p) => (
          <label key={p.id} className="pick" title={p.name}>
            <input
              type="radio"
              name={`half-${which}`}
              checked={p.id === current.id}
              onChange={() => onPick(p)}
              aria-label={p.name}
            />
            <img src={pieSrc(p.id, 480)} width={60} height={60} alt="" loading="lazy" />
          </label>
        ))}
      </div>
    </fieldset>
  )
}

const TurnIcon = () => (
  <svg
    viewBox="0 0 32 32"
    width="34"
    height="34"
    fill="none"
    stroke="currentColor"
    strokeWidth="3.2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M25.5 12A10.5 10.5 0 1 0 26.5 18" />
    <path d="M26.5 5.5V12.5H19.5" />
  </svg>
)

export default function Hero() {
  const hero = useRef<HTMLElement>(null)
  const paths = useRef<(SVGPathElement | null)[]>([])
  const [l, setL] = useState<SideState>({ n: 0, slots: [pies[0], pies[2]] })
  const [r, setR] = useState<SideState>({ n: 0, slots: [pies[1], pies[3]] })
  const [said, setSaid] = useState('')
  useDriver(hero, paths)

  // What's been asked for (instant) versus what has turned into view (once the
  // picture is ready). The last request always wins.
  const [want, setWant] = useState({ l: pies[0], r: pies[1] })
  const latest = useRef(want)

  const pick = (which: Which, p: Pie) => {
    if (latest.current[which].id === p.id) return
    latest.current = { ...latest.current, [which]: p }
    setWant(latest.current)
    const img = new Image()
    img.sizes = '(max-width: 1023px) 95vw, 48vw'
    img.srcset = pieSet(p.id)
    const go = () => {
      if (latest.current[which].id !== p.id) return
      ;(which === 'l' ? setL : setR)((s) => {
        if (now(s).id === p.id) return s
        const n = s.n + 1
        return { n, slots: n % 2 ? [s.slots[0], p] : [p, s.slots[1]] }
      })
      setSaid(`Half ${latest.current.l.short}, half ${latest.current.r.short}.`)
    }
    Promise.race([img.decode(), new Promise((ok) => setTimeout(ok, 700))]).then(go, go)
  }
  const next = (which: Which) => {
    const other = latest.current[which === 'l' ? 'r' : 'l']
    let i = pies.findIndex((p) => p.id === latest.current[which].id)
    do i = (i + 1) % pies.length
    while (pies[i].id === other.id)
    pick(which, pies[i])
  }

  const L = now(l)
  const R = now(r)
  const deal =
    L.id === R.id
      ? `Wait, you both want ${L.short}? That was easy.`
      : `Half ${L.short}, half ${R.short}. We’ll put both on one pizza.`
  return (
    <section ref={hero} className="hero ready" style={{ '--fgl': L.ink, '--fgr': R.ink } as CSSProperties}>
      <div className="stage">
        <div className="behind">
          <h2>No debate.</h2>
          <p className="lede mt-6 max-w-[30rem]">
            {deal}
          </p>
        </div>

        <div className="turner" aria-hidden="true">
          <Side which="l" s={l} eager />
          <Side which="r" s={r} eager />
          <svg className="strands">
            {STRANDS.map((_, i) => (
              <path key={i} ref={(n) => void (paths.current[i] = n)} />
            ))}
          </svg>
        </div>

        <h1>
          <span className="claim l" style={{ '--fg': L.ink } as CSSProperties}>
            <span className="claim-word">
              <span>Your </span>
              <span>half. </span>
            </span>
          </span>
          <span className="claim r" style={{ '--fg': R.ink } as CSSProperties}>
            <span className="claim-word">
              <span>Their </span>
              <span>half. </span>
            </span>
          </span>
        </h1>

        <div className="claim claim-ui l" style={{ '--fg': L.ink } as CSSProperties}>
          <Picks which="l" current={want.l} onPick={(p) => pick('l', p)} />
          <p className="now">{L.name}</p>
        </div>
        <div className="claim claim-ui r" style={{ '--fg': R.ink } as CSSProperties}>
          <Picks which="r" current={want.r} onPick={(p) => pick('r', p)} />
          <p className="now">{R.name}</p>
        </div>

        <div className="tap left-0" aria-hidden="true" onClick={() => next('l')} />
        <div className="tap right-0" aria-hidden="true" onClick={() => next('r')} />
        <button
          type="button"
          className="swap l"
          onClick={() => next('l')}
          aria-label={`Change your half. Now: ${L.name}`}
        >
          <span>{L.name}</span>
          <span className="swap-do">
            <TurnIcon /> Swap it
          </span>
        </button>
        <button
          type="button"
          className="swap r"
          onClick={() => next('r')}
          aria-label={`Change their half. Now: ${R.name}`}
        >
          <span>{R.name}</span>
          <span className="swap-do">
            <TurnIcon /> Swap it
          </span>
        </button>
        <p className="sr-only" role="status">
          {said}
        </p>

        <div className="hero-foot wrap">
          <p className="foot-l">
            <span>Pizza on the square in Sunbury, Ohio.</span>{' '}
            <strong>
              <StatusLine />.
            </strong>
          </p>
          <div className="foot-r">
            <Link href="/menu" className="btn btn-white">
              See the menu
            </Link>
            <OrderButton className="btn" />
          </div>
        </div>
      </div>
      <div className="still-only wrap py-16 text-center text-white">
        <p className="display h-xl">No debate.</p>
        <p className="lede mx-auto mt-4 max-w-[30rem]">
          {deal}
        </p>
      </div>
    </section>
  )
}
