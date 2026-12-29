import { pieSrc } from '../data/pies'
import { To } from '../components/ui'

export default function NotFound() {
  return (
    <section className="top grid min-h-svh items-center bg-[var(--yellow)]">
      <div className="wrap grid w-full items-center gap-10 lg:grid-cols-2">
        <div>
          <h1 className="h-xl">Somebody ate this page.</h1>
          <p className="lede mt-6 max-w-[26rem]">
            The page you wanted isn’t here. There’s plenty more on the menu, though.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <To href="/menu" className="btn btn-red">
              See the menu
            </To>
            <To href="/" className="btn btn-white">
              Go home
            </To>
          </div>
        </div>
        <img
          src={pieSrc('pepperoni', 1200)}
          alt="A pepperoni pizza with one big slice missing"
          width={1200}
          height={1200}
          className="w-full rounded-full"
          style={{
            clipPath: 'polygon(50% 50%, 118% 0%, 100% -20%, -20% -20%, -20% 120%, 120% 120%, 120% 62%)',
          }}
        />
      </div>
    </section>
  )
}
