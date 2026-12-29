import { useState } from 'react'
import { Link } from 'wouter'
import { pizzaSizes, specialtyPizzas, type SpecialtyPizza } from '../data/site'
import { moods, pieMoods, slug, type Mood } from '../data/menuTags'
import { pieSrc } from '../data/pies'
import { nice } from '../lib/list'

function Detail({ pie }: { pie: SpecialtyPizza }) {
  return (
    <div className="wall-detail">
      {pie.name === 'Old World' && (
        <img src={pieSrc('old-world', 480)} width={480} height={480} alt="" loading="lazy" className="wall-pie" />
      )}
      <h3>{nice(pie.name)}</h3>
      <p className="mt-3">{nice(pie.desc)}</p>
      <dl className="sizes mt-5">
        {pizzaSizes.map(
          (s) =>
            pie.prices[s.key] && (
              <div key={s.key}>
                <dt>{s.key === 'gf' ? '12″ cauli' : s.label}</dt>
                <dd>{pie.prices[s.key]}</dd>
              </div>
            ),
        )}
      </dl>
      <Link href={`/menu#${slug(pie.name)}`} className="btn mt-6">
        Find it on the menu
      </Link>
    </div>
  )
}

export default function PieWall() {
  const [mood, setMood] = useState<Mood | null>(null)
  const [open, setOpen] = useState<string>('Old World')
  const list = specialtyPizzas.filter((p) => !mood || pieMoods[p.name]?.includes(mood))
  const shown = list.find((p) => p.name === open) ?? list[0]
  const choose = (m: Mood | null) => {
    setMood(m)
    const next = specialtyPizzas.filter((p) => !m || pieMoods[p.name]?.includes(m))
    if (!next.some((p) => p.name === open)) setOpen(next[0].name)
  }
  return (
    <section className="wall">
      <div className="wrap">
        <h2 className="h-lg max-w-[14ch]">What are you in the mood for?</h2>
        <div className="chips mt-8" role="group" aria-label="Filter our pies">
          <button type="button" className="chip" aria-pressed={!mood} onClick={() => choose(null)}>
            All {specialtyPizzas.length}
          </button>
          {moods.map((m) => (
            <button
              key={m}
              type="button"
              className="chip"
              aria-pressed={mood === m}
              onClick={() => choose(m)}
            >
              {m}
            </button>
          ))}
        </div>
        <div className="wall-grid mt-10 lg:mt-14">
          <ul className="names">
            {list.map((p) => {
              const on = shown.name === p.name
              return (
                <li key={p.name}>
                  <button type="button" aria-expanded={on} onClick={() => setOpen(p.name)}>
                    {nice(p.name)}
                  </button>
                  {on && <Detail pie={p} />}
                </li>
              )
            })}
          </ul>
          <aside aria-live="polite">
            <Detail pie={shown} />
          </aside>
        </div>
      </div>
    </section>
  )
}
