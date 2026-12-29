import { Link } from 'wouter'
import { company, subsMenu } from '../data/site'
import Hero from '../components/Hero'
import PieWall from '../components/PieWall'
import SquaresOrTriangles from '../components/SquaresOrTriangles'
import Reviews from '../components/Reviews'
import SquareMap from '../components/SquareMap'
import { HolidayNote, Hours, statusLine, useStatus } from '../components/Status'
import { OrderButton } from '../components/ui'

const family = subsMenu.flatMap((g) => g.items).find((i) => i.name === 'Family Special')

function Tonight() {
  const status = useStatus()
  return (
    <section className="tonight">
      <div className="wrap tonight-grid">
        <div>
          <h2 className="h-xl">{statusLine(status)}.</h2>
          <HolidayNote className="lede mt-7 space-y-1" />
          <p className="lede mt-7 max-w-[34rem]">
            Eat in, grab a seat at the bar, or call ahead and pick it up.
          </p>
          <div className="on-dark mt-8 flex flex-wrap gap-3">
            <OrderButton />
            <a href={company.mapsDir} target="_blank" rel="noopener noreferrer" className="btn btn-white">
              Get directions
            </a>
          </div>
        </div>
        <div className="special">
          <h3 className="h-md">Feeding the whole crew?</h3>
          <p className="price mt-5">
            <span className="align-[0.42em] text-[0.42em]">$</span>
            {family?.price}
          </p>
          <p className="lede mt-5">
            The Family Special is a 16″ pizza with one topping, two Italian subs and a 2-liter.
          </p>
        </div>
      </div>
    </section>
  )
}

function Room() {
  return (
    <section className="room">
      <div className="wrap room-grid">
        <figure className="neon">
          <img
            src="/images/neon-love-pizza.webp"
            srcSet="/images/neon-love-pizza-700.webp 700w, /images/neon-love-pizza.webp 1050w"
            sizes="(max-width: 1023px) 92vw, 40vw"
            alt="Red neon sign on our wall that reads: All you need is love and pizza"
            width={1050}
            height={1400}
            loading="lazy"
          />
        </figure>
        <div className="words">
          <h2 className="h-xl">Or stay a while.</h2>
          <p className="lede mt-6 max-w-[32rem]">
            We’ve got a full bar, cold beer, Keno on the screen and tables out front. Come for a pizza and end
            up staying for two.
          </p>
          <Link href="/menu#bar" className="btn btn-red on-dark mt-8">
            See what’s at the bar
          </Link>
        </div>
        <figure className="patio">
          <img
            src="/images/storefront-neon-night.webp"
            srcSet="/images/storefront-neon-night-700.webp 700w, /images/storefront-neon-night.webp 1200w"
            sizes="(max-width: 1023px) 92vw, 48vw"
            alt="Two beers on the table outside our front window at dusk, with Keno and pizza signs glowing"
            width={1200}
            height={1600}
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  )
}

function Find() {
  return (
    <section className="find">
      <div className="wrap grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-20">
        <SquareMap className="w-full" />
        <div>
          <h2 className="h-lg">Right on the square.</h2>
          <p className="lede mt-5">
            {company.address.street}, {company.address.city}, Ohio {company.address.zip}
          </p>
          <div className="mt-6">
            <Hours />
          </div>
          <HolidayNote className="mt-5 space-y-1" />
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={company.mapsDir} target="_blank" rel="noopener noreferrer" className="btn">
              Get directions
            </a>
            <a href={company.phoneHref} className="btn btn-white">
              {company.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Tonight />
      <PieWall />
      <SquaresOrTriangles />
      <Reviews />
      <Room />
      <Find />
    </>
  )
}
