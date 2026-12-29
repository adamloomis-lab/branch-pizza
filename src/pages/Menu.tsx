import { useEffect, useMemo, useRef, useState } from 'react'
import { X } from 'lucide-react'
import {
  barMenu,
  buildYourOwn,
  company,
  pizzaSizes,
  saladDressings,
  specialtyPizzas,
  startersMenu,
  subsMenu,
  wingDryRubs,
  wingSauces,
  type MenuGroup,
  type MenuItem,
  type PizzaSizeKey,
} from '../data/site'
import { slug } from '../data/menuTags'
import { pieSrc } from '../data/pies'
import { addLine, changeQty, clearList, count, money, nice, total, useList, type Line } from '../lib/list'
import { useOrdering } from '../lib/ordering'
import { OrderButton } from '../components/ui'
import { StatusLine } from '../components/Status'

// "5 for 6.00 · 10 for 11.00" -> two things you can add
function options(price = ''): { label: string; price: number }[] {
  return price
    .split('·')
    .map((part) => {
      const m = part.trim().match(/^(.*?)(?:\s+for)?\s*(\d+\.\d{2})$/)
      return m
        ? { label: /^\d+$/.test(m[1].trim()) ? `${m[1].trim()} pc` : m[1].trim(), price: Number(m[2]) }
        : null
    })
    .filter((x): x is { label: string; price: number } => !!x)
}

const groups = [...startersMenu, ...subsMenu]
const jump = [
  { id: 'pizza', label: 'Pizza' },
  ...['Starters', 'Wings', 'Salads', 'Subs', 'Dinners', 'Specials', 'Dessert', 'Beverages'].map((t) => ({
    id: slug(t),
    label: t === 'Beverages' ? 'Drinks' : t,
  })),
  { id: 'bar', label: 'The bar' },
]
const fresh = [
  ['pepperoni-cup-rack', 'Pizza covered in crispy pepperoni cups, just out of the oven'],
  ['white-bacon-pizza', 'White pizza with chicken and bacon, held up at the bar'],
  ['classic-pepperoni', 'Pepperoni pizza cut in squares, held up at the bar'],
]
const photo: Record<string, string> = {
  'Old World': 'old-world',
  'Chicken Bacon Ranch': 'chicken-bacon-ranch',
}

/** True for a moment after a tap, so the button you pressed can say "Added". */
function useAdded() {
  const [added, setAdded] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const flash = () => {
    setAdded(true)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setAdded(false), 1500)
  }
  return [added, flash] as const
}

function Add({ name, detail, price, id }: { name: string; detail: string; price: number; id: string }) {
  const qty = useList().find((l) => l.id === id)?.qty ?? 0
  const [added, flash] = useAdded()
  return (
    <button
      type="button"
      className={`add ${qty ? 'on' : ''} ${added ? 'added' : ''}`}
      onClick={() => {
        addLine({ id, name, detail, price })
        flash()
      }}
    >
      <span className="sr-only">Add {nice(name)} to your list: </span>
      <span className="add-what">
        {detail && <small>{detail}</small>}
        {price.toFixed(2)}
      </span>
      <span className="add-yes" aria-hidden="true">
        Added
      </span>
      <i aria-hidden="true">+</i>
      {qty > 0 && (
        <b key={qty}>
          {qty}
          <span className="sr-only"> on your list</span>
        </b>
      )}
    </button>
  )
}

/** The bigger "add this to my list" button on the two build-it cards. */
function AddBig({
  label,
  line,
  className,
  blocked,
}: {
  label: string
  line: Omit<Line, 'qty'>
  className: string
  blocked?: string
}) {
  const qty = useList().find((l) => l.id === line.id)?.qty ?? 0
  const [added, flash] = useAdded()
  return (
    <button
      type="button"
      className={`btn ${className}`}
      disabled={!!blocked}
      onClick={() => {
        addLine(line)
        flash()
      }}
    >
      {blocked ?? (added ? `Added. ${qty} on your list` : `Add this ${label} to my list`)}
    </button>
  )
}

const allToppings = buildYourOwn.toppings
  .replace(/\.$/, '')
  .split(/, | and /)
  .map((t) => t[0].toUpperCase() + t.slice(1))

function BuildYourOwn({ size, label }: { size: PizzaSizeKey; label: string }) {
  const [picked, setPicked] = useState<string[]>([])
  const tops = allToppings.filter((t) => picked.includes(t))
  const price = Number(buildYourOwn.prices[size])
  return (
    <div className="rounded-[2rem] bg-[var(--yellow)] p-7 lg:p-10">
      <h2 className="h-md">Build your own.</h2>
      <p className="mt-4 max-w-[34rem]">
        A {label} cheese pizza is {money(price)}. Toppings are extra, and we’ll give you the full price when
        you order. Want it Chicago style? Just ask. That’s extra too.
      </p>
      <fieldset className="mt-5">
        <legend className="font-bold">Pick your toppings</legend>
        <div className="tops mt-3">
          {allToppings.map((t) => (
            <label key={t}>
              <input
                type="checkbox"
                checked={picked.includes(t)}
                onChange={() =>
                  setPicked(picked.includes(t) ? picked.filter((x) => x !== t) : [...picked, t])
                }
              />
              <span>{t}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <AddBig
          label={label}
          className=""
          line={{
            id: `byo:${size}:${tops.join('+')}`,
            name: tops.length ? `Build your own: ${tops.join(', ')}` : 'Build your own: plain cheese',
            detail: label,
            price,
            more: tops.length ? 'toppings' : undefined,
          }}
        />
        <p className="font-bold" role="status">
          {money(price)}
          {tops.length > 0 && ` plus ${tops.length} ${tops.length === 1 ? 'topping' : 'toppings'}`}
        </p>
      </div>
    </div>
  )
}

/** What the running total can't include yet. */
function extras(lines: Line[]) {
  const half = lines.some((l) => l.more === 'half' || !l.price) && 'half and half'
  const tops = lines.some((l) => l.more === 'toppings') && 'toppings'
  const what = [half, tops].filter(Boolean).join(' and your ')
  return what && `Plus your ${what}. We’ll give you the full price when you order.`
}

function Item({ it }: { it: MenuItem }) {
  const opts = options(it.price)
  return (
    <li className={`item ${opts.length > 1 ? 'multi' : ''}`} id={slug(it.name)}>
      <h3>{nice(it.name)}</h3>
      {it.desc && <p>{nice(it.desc)}</p>}
      <div className="adds">
        {opts.map((o) => (
          <Add
            key={o.label}
            id={`${slug(it.name)}:${o.label}`}
            name={it.name}
            detail={o.label}
            price={o.price}
          />
        ))}
      </div>
    </li>
  )
}

function Group({ title, tint, children }: { title: string; tint?: string; children?: React.ReactNode }) {
  const g = groups.find((x) => x.title === title) as MenuGroup
  return (
    <section id={slug(title)} className="menu-sec" style={tint ? { background: tint } : undefined}>
      <div className="wrap">
        <div className={g.items.length > 4 ? undefined : 'sec-side'}>
          <div>
            <h2 className="h-lg">{title === 'Beverages' ? 'Drinks' : title}</h2>
            {g.note && <p className="lede mt-3 max-w-[42rem]">{g.note}</p>}
          </div>
          <ul className={g.items.length > 4 ? 'items-2 mt-6' : 'mt-6 lg:mt-0'}>
            {g.items.map((it) => (
              <Item key={it.name} it={it} />
            ))}
          </ul>
        </div>
        {children}
      </div>
    </section>
  )
}

const Flavors = ({ title, list }: { title: string; list: string[] }) => (
  <div>
    <h3 className="h-md">{title}</h3>
    <p className="lede mt-3">{list.join(', ')}.</p>
  </div>
)

function SizePicker({ size, setSize }: { size: PizzaSizeKey; setSize: (s: PizzaSizeKey) => void }) {
  return (
    <fieldset>
      <legend className="h-md display mb-4">What size?</legend>
      <div className="seg">
        {pizzaSizes.map((s) => (
          <label key={s.key}>
            <input type="radio" name="size" checked={size === s.key} onChange={() => setSize(s.key)} />
            <span>{s.key === 'gf' ? '12″ cauliflower crust' : s.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function HalfAndHalf({ label }: { label: string }) {
  const [two, setTwo] = useState(['Old World', 'Pickleback Pie'])
  const [a, b] = two
  const names = ['Your half', 'Their half']
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-[var(--red)] p-7 text-white lg:p-10">
      <div className="split-pie" aria-hidden="true">
        <img src={pieSrc('old-world', 480)} width={480} height={480} alt="" loading="lazy" />
        <img src={pieSrc('pepperoni-pineapple', 480)} width={480} height={480} alt="" loading="lazy" />
      </div>
      <h2 className="h-md max-w-[13ch] pr-16">Can’t agree? Go half and half.</h2>
      <p className="mt-4 max-w-[24rem] pr-6 sm:pr-0">
        Pick any two. The price depends on the pair, so we’ll tell you when you call.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {names.map((n, i) => (
          <label className="font-bold">
            {n}
            <select
              className="half-pick"
              value={two[i]}
              onChange={(e) => setTwo(two.map((x, k) => (k === i ? e.target.value : x)))}
            >
              {specialtyPizzas.map((p) => (
                <option key={p.name} value={p.name}>
                  {nice(p.name)}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <AddBig
        label={label}
        className="btn-white on-dark mt-5"
        blocked={a === b ? 'Pick two different pies' : undefined}
        line={{
          id: `half:${label}:${[a, b].sort().join('+')}`,
          name: `Half ${a}, half ${b}`,
          detail: label,
          price: 0,
          more: 'half',
        }}
      />
    </div>
  )
}

function Pizza() {
  const [size, setSize] = useState<PizzaSizeKey>('14')
  const label = size === 'gf' ? '12″ cauliflower' : `${size}″`
  return (
    <section id="pizza" className="menu-sec">
      <div className="wrap">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="h-lg max-w-[12ch]">{specialtyPizzas.length} specialty pies.</h2>
          <SizePicker size={size} setSize={setSize} />
        </div>
        <ul className="items-2 mt-8">
          {specialtyPizzas.map((p) => {
            const price = p.prices[size]
            return (
              <li key={p.name} className="item" id={slug(p.name)}>
                <h3>
                  {photo[p.name] && (
                    <img src={pieSrc(photo[p.name], 480)} width={64} height={64} alt="" loading="lazy" />
                  )}
                  {nice(p.name)}
                </h3>
                <p>{nice(p.desc)}</p>
                <div className="adds">
                  {price ? (
                    <Add id={`${slug(p.name)}:${size}`} name={p.name} detail={label} price={Number(price)} />
                  ) : (
                    <span className="pt-2 text-base font-semibold">Not on this crust</span>
                  )}
                </div>
              </li>
            )
          })}
        </ul>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <HalfAndHalf label={label} />
          <BuildYourOwn size={size} label={label} />
        </div>
      </div>
    </section>
  )
}

function ListTray() {
  const lines = useList()
  const ordering = useOrdering()
  const dlg = useRef<HTMLDialogElement>(null)
  const [copied, setCopied] = useState(false)
  const n = count(lines)
  const text = useMemo(
    () =>
      lines.map((l) => `${l.qty} x ${nice(l.name)}${l.detail ? ` (${l.detail})` : ''}`).join('\n') +
      (total(lines) > 0 ? `\n${money(total(lines))} before tax` : '') +
      (extras(lines) ? `\n${extras(lines)}` : ''),
    [lines],
  )
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      /* the list is on screen either way */
    }
  }
  return (
    <>
      <p className="sr-only" role="status">
        {n > 0 ? `${n} on your list${total(lines) > 0 ? `, ${money(total(lines))}` : ''}` : ''}
      </p>
      {n > 0 && (
        <button type="button" className="btn btn-red tray" onClick={() => dlg.current?.showModal()}>
          <span key={n} className="bump">
            See your list: {n}
            {total(lines) > 0 && `, ${money(total(lines))}`}
          </span>
        </button>
      )}
      <dialog
        ref={dlg}
        className="list-dlg"
        aria-labelledby="list-h"
        onClick={(e) => e.target === dlg.current && dlg.current.close()}
      >
        <div className="flex min-h-full flex-col p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 id="list-h" className="h-md">
              Your list
            </h2>
            <button
              type="button"
              className="round"
              aria-label="Close your list"
              onClick={() => dlg.current?.close()}
            >
              <X size={22} strokeWidth={3} aria-hidden="true" />
            </button>
          </div>
          {n === 0 ? (
            <p className="lede mt-8">Nothing here yet. Tap a plus on the menu to add something.</p>
          ) : (
            <>
              <ul className="mt-6 flex-1">
                {lines.map((l) => (
                  <li
                    key={l.id}
                    className="flex items-center justify-between gap-4 border-b-2 border-black/15 py-4"
                  >
                    <div>
                      <p className="text-xl font-bold leading-tight">{nice(l.name)}</p>
                      <p className="mt-0.5">
                        {[
                          l.detail,
                          l.price
                            ? money(l.price) + (l.more === 'toppings' ? ' plus toppings' : '')
                            : 'ask for the price',
                        ]
                          .filter(Boolean)
                          .join(', ')}
                      </p>
                    </div>
                    <div className="flex flex-none items-center gap-3">
                      <button
                        type="button"
                        className="round"
                        aria-label={`One less ${nice(l.name)}`}
                        onClick={() => changeQty(l.id, -1)}
                      >
                        −
                      </button>
                      <span className="min-w-5 text-center text-xl font-bold tabular-nums">{l.qty}</span>
                      <button
                        type="button"
                        className="round"
                        aria-label={`One more ${nice(l.name)}`}
                        onClick={() => changeQty(l.id, 1)}
                      >
                        +
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              {total(lines) > 0 && <p className="display mt-8 text-5xl">{money(total(lines))}</p>}
              {extras(lines) && <p className="mt-4 font-semibold">{extras(lines)}</p>}
              <p className="mt-2">
                Before tax. This is a shopping list, not an order, so{' '}
                {ordering === 'off'
                  ? 'give us a call and read it to us.'
                  : 'call us or order online when you’re ready.'}
              </p>
              <div className="mt-6 grid gap-3">
                {ordering === 'off' ? null : <OrderButton className="btn btn-red" />}
                <a href={company.phoneHref} className={`btn ${ordering === 'off' ? 'btn-red' : ''}`}>
                  Call {company.phone}
                </a>
                <button type="button" className="btn btn-white" onClick={copy}>
                  {copied ? 'Copied' : 'Copy my list'}
                </button>
                <button type="button" className="link min-h-11 justify-self-center" onClick={clearList}>
                  Start over
                </button>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  )
}

export default function Menu() {
  const [at, setAt] = useState('pizza')
  const rail = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAt(e.target.id)), {
      rootMargin: '-25% 0px -70% 0px',
    })
    jump.forEach((j) => {
      const el = document.getElementById(j.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    const r = rail.current
    const a = r?.querySelector<HTMLElement>('[aria-current]')
    if (r && a) r.scrollTo({ left: a.offsetLeft - r.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' })
  }, [at])

  return (
    <>
      <section className="top bg-[var(--cheddar)]">
        <img
          src={pieSrc('potato', 800)}
          alt=""
          width={800}
          height={800}
          fetchPriority="high"
          className="spin-in absolute -right-[22vw] -top-[6vw] w-[62vw] max-w-[46rem] rounded-full lg:-right-[6vw] lg:w-[42vw]"
        />
        <div className="wrap relative">
          <h1 className="h-xl max-w-[9ch]">What’ll it be?</h1>
          <p className="lede mt-6 max-w-[21rem] font-semibold sm:max-w-[27rem]">
            <StatusLine />. Tap + to make your list, then call it in.
          </p>
        </div>
      </section>

      <div className="menu-tools">
        <nav className="wrap" aria-label="Menu sections">
          <div ref={rail} className="menu-jump">
            {jump.map((j) => (
              <a key={j.id} href={`#${j.id}`} aria-current={at === j.id ? 'true' : undefined}>
                {j.label}
              </a>
            ))}
          </div>
        </nav>
      </div>

      <Pizza />
      <div className="fresh">
        {fresh.map(([id, alt]) => (
          <img
            key={id}
            src={`/images/${id}-700.webp`}
            srcSet={`/images/${id}-700.webp 700w, /images/${id}.webp 1200w`}
            sizes="(max-width: 639px) 50vw, 34vw"
            width={1200}
            height={1600}
            alt={alt}
            loading="lazy"
          />
        ))}
      </div>
      <Group title="Starters" tint="var(--ranch)" />
      <Group title="Wings">
        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-16">
          <Flavors title="Sauces" list={wingSauces} />
          <Flavors title="Dry rubs" list={wingDryRubs} />
        </div>
      </Group>
      <Group title="Salads" tint="var(--pickle)">
        <div className="mt-10">
          <Flavors title="Dressings" list={saladDressings} />
        </div>
      </Group>
      <Group title="Subs" />
      <Group title="Dinners" tint="var(--ranch)" />
      <Group title="Specials" tint="var(--yellow)" />
      <Group title="Dessert" />
      <Group title="Beverages" tint="var(--ranch)" />

      <section id="bar" className="menu-sec bg-[var(--ink)] text-white">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <h2 className="h-lg">The bar.</h2>
            <p className="lede mt-5 max-w-[26rem]">
              It’s a full bar, so ask for a mixed drink too. Beers come and go, and we’ll tell you what’s cold
              tonight.
            </p>
            <h3 className="h-md mt-10">Wine</h3>
            <p className="lede mt-3">{barMenu.wine.map((w) => w.name).join(', ')}.</p>
            <img
              src="/images/storefront-neon-night-700.webp"
              srcSet="/images/storefront-neon-night-700.webp 700w, /images/storefront-neon-night.webp 1200w"
              sizes="(max-width: 1023px) 92vw, 38vw"
              width={1200}
              height={1600}
              alt="Two beers on a table out front, with the Keno and pizza signs lit in the window"
              loading="lazy"
              className="mt-10 aspect-[5/4] w-full object-cover object-[50%_78%]"
            />
          </div>
          <div>
            <h3 className="h-md">Beer, cider and seltzer</h3>
            <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
              {barMenu.beer.map((b) => (
                <li key={b.name} className="flex justify-between gap-4 border-b-2 border-white/15 py-3">
                  <span className="font-semibold">{b.name}</span>
                  <span className="text-right text-white/80">{b.style}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <ListTray />
    </>
  )
}
