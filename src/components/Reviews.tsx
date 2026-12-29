import { useEffect, useState } from 'react'
import { company, ratingSummary, reviews } from '../data/site'

export default function Reviews() {
  const [sum, setSum] = useState({ value: String(ratingSummary.value), count: ratingSummary.count })
  useEffect(() => {
    fetch(`/api/reviews?id=${company.placeId}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { rating?: number; total?: number } | null) => {
        if (d?.rating && d?.total) setSum({ value: String(d.rating), count: d.total })
      })
      .catch(() => {})
  }, [])
  return (
    <section className="talk">
      <div className="wrap">
        <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="h-xl max-w-[11ch]">People have opinions.</h2>
          <p className="lede max-w-[24rem]">
            {sum.value} stars from {sum.count} Google reviews.{' '}
            <a href={company.mapsListing} target="_blank" rel="noopener noreferrer" className="link">
              Read them, or leave yours
            </a>
          </p>
        </div>
        <div className="thread">
          {reviews.slice(0, 5).map((r) => (
            <figure key={r.name} className="say rise">
              <blockquote>{r.quote}</blockquote>
              <figcaption>{r.name}, on Google</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
