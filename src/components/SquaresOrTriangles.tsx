import { useEffect, useRef } from 'react'

// Two real pies, one cut in squares, one in triangles. The line between them
// slides as you scroll, or jumps to whichever side you pick.
export default function SquaresOrTriangles() {
  const ref = useRef<HTMLElement>(null)
  const goal = useRef<number | null>(null)

  useEffect(() => {
    const el = ref.current
    const top = el?.querySelector<HTMLElement>('.cut-top')
    if (!el || !top || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let seen = false
    let x = 74
    let lastTop = 0
    const frame = () => {
      const y = el.getBoundingClientRect().top
      if (goal.current !== null && Math.abs(y - lastTop) > 90) goal.current = null
      if (goal.current === null) lastTop = y
      const p = Math.min(1, Math.max(0, (innerHeight * 0.35 - y) / (el.offsetHeight - innerHeight * 0.75)))
      const want = goal.current ?? 78 - p * 56
      x += (want - x) * 0.12
      top.style.setProperty('--x', `${x.toFixed(2)}%`)
      raf = seen ? requestAnimationFrame(frame) : 0
    }
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      if (seen && !raf) raf = requestAnimationFrame(frame)
    })
    io.observe(el)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  const show = (x: number) => {
    goal.current = x
    ref.current?.querySelector<HTMLElement>('.cut-top')?.style.setProperty('--x', `${x}%`)
  }
  return (
    <section ref={ref} className="cut">
      <div className="cut-stage">
        <img
          src="/images/pepperoni-cup-top.webp"
          srcSet="/images/pepperoni-cup-top-700.webp 700w, /images/pepperoni-cup-top.webp 1131w"
          sizes="(max-width: 700px) 70vh, 100vw"
          alt="Pepperoni pizza cut into triangles, held up at the bar"
          width={1131}
          height={1600}
          loading="lazy"
        />
        <div className="cut-top" style={{ '--x': '60%' } as React.CSSProperties}>
          <img
            src="/images/bacon-cheddar-box.webp"
            srcSet="/images/bacon-cheddar-box-700.webp 700w, /images/bacon-cheddar-box.webp 1200w"
            sizes="(max-width: 700px) 70vh, 100vw"
            alt="Bacon and cheddar pizza cut into squares, in the box with a cup of dip"
            width={1200}
            height={1600}
            loading="lazy"
          />
        </div>
        <div className="cut-copy">
          <h2 className="h-xl">Squares or triangles?</h2>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
            <div className="flex gap-3 on-dark">
              <button type="button" className="btn btn-white" onClick={() => show(108)}>
                Squares
              </button>
              <button type="button" className="btn btn-yellow" onClick={() => show(-8)}>
                Triangles
              </button>
            </div>
            <p className="lede max-w-[26rem]">We cut both. Tell us which when you order.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
