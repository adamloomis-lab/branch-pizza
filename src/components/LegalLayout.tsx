import type { ReactNode } from 'react'

export default function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string
  updated: string
  children: ReactNode
}) {
  return (
    <>
      <section className="top bg-[var(--ranch)]">
        <div className="wrap">
          <h1 className="h-lg">{title}</h1>
          <p className="mt-4 font-semibold">Last updated {updated}</p>
        </div>
      </section>
      <section className="bg-white pb-24 pt-2">
        <div className="wrap">
          <div className="prose-legal">{children}</div>
        </div>
      </section>
    </>
  )
}
