import { company } from '../data/site'
import { pieSet, pieSrc } from '../data/pies'
import { OrderButton, Slice, To } from '../components/ui'

export default function About() {
  return (
    <>
      <section className="top bg-[var(--red)] text-white">
        <Slice className="absolute -right-10 top-24 w-[46vw] max-w-[34rem] rotate-12 text-[var(--red-deep)] lg:right-[6vw]" />
        <div className="wrap relative">
          <h1 className="h-xl max-w-[12ch]">Settling pizza arguments since 1977.</h1>
          <p className="lede mt-7 max-w-[30rem]">
            Branch Pizza is a women-owned pizza place on the square in downtown Sunbury. The sign says “Still
            the best in Sunbury.” Come see if you agree.
          </p>
        </div>
      </section>

      <section className="overflow-hidden bg-white py-20 lg:py-32">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="lg:order-2">
            <h2 className="h-lg">Little cups. Crispy edges.</h2>
            <p className="lede mt-6 max-w-[32rem]">
              Ask a regular what to get and you’ll probably hear “Old World.” The pepperoni on it curls up in
              the oven, so every piece turns into a tiny cup with a crunchy rim. There’s mozzarella and smoked
              provolone under there too, if you can find it.
            </p>
            <To href="/menu#old-world" className="btn mt-8">
              Old World on the menu
            </To>
          </div>
          <img
            src={pieSrc('old-world', 1200)}
            srcSet={pieSet('old-world')}
            sizes="(max-width: 1023px) 100vw, 55vw"
            alt="Old World pizza covered edge to edge in crisp pepperoni cups"
            width={1200}
            height={1200}
            loading="lazy"
            className="spin-in w-[112%] max-w-none -translate-x-[16%] rounded-full lg:w-[118%]"
          />
        </div>
      </section>

      <section className="relative bg-[var(--ink)] text-white">
        <img
          src="/images/downtown-sunbury-1800.webp"
          srcSet="/images/downtown-sunbury-900.webp 900w, /images/downtown-sunbury-1800.webp 1800w"
          sizes="(max-width: 700px) 110vh, 100vw"
          alt="Downtown Sunbury from the air, with the village square full of people"
          width={1800}
          height={1199}
          loading="lazy"
          className="h-[70svh] w-full object-cover lg:h-[92svh]"
        />
        <div className="wrap pb-20 pt-10 lg:grid lg:grid-cols-[1.2fr_1fr] lg:gap-20 lg:pb-28 lg:pt-16">
          <h2 className="h-lg">You can’t miss the square.</h2>
          <p className="lede mt-5 lg:mt-2">
            We’re on Vernon Street, right across from the middle of town. If there’s something going on
            downtown, there’s probably somebody carrying one of our boxes through it.
          </p>
        </div>
      </section>

      <section className="bg-[var(--yellow)] py-20 lg:py-32">
        <div className="wrap">
          <figure>
            <blockquote className="display h-xl max-w-[15ch]">
              “Give these ladies a chance I think you’ll be happy.”
            </blockquote>
            <figcaption className="lede mt-6">Danny Wise, in a Google review</figcaption>
          </figure>
          <div className="mt-10 flex flex-wrap gap-3">
            <OrderButton />
            <a href={company.mapsDir} target="_blank" rel="noopener noreferrer" className="btn btn-white">
              Get directions
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
