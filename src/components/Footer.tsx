import { Link } from 'wouter'
import { company } from '../data/site'
import { LogoMark, OrderButton, Profiles } from './ui'
import { Hours } from './Status'

export default function Footer() {
  return (
    <footer className="foot on-dark">
      <div className="wrap grid gap-14 pb-10 pt-20 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_0.7fr] lg:gap-20 lg:pt-28">
        <div>
          <LogoMark className="w-full max-w-[21rem]" />
          <p className="lede mt-8">
            <a href={company.mapsDir} target="_blank" rel="noopener noreferrer">
              {company.addressOneLine}
            </a>
            <br />
            <a href={company.phoneHref}>{company.phone}</a>
          </p>
          <OrderButton className="btn btn-red mt-6" />
        </div>
        <div>
          <h2 className="h-md mb-4">Hours</h2>
          <Hours />
        </div>
        <div className="flex flex-col gap-10">
          <nav aria-label="Footer">
            <h2 className="h-md mb-3">Look around</h2>
            <ul className="text-[1.1875rem]">
              <li>
                <Link href="/menu">Menu</Link>
              </li>
              <li>
                <Link href="/about">Our story</Link>
              </li>
              <li>
                <Link href="/contact">Find us</Link>
              </li>
              <li>
                <Link href="/careers">Jobs</Link>
              </li>
            </ul>
          </nav>
          <div>
            <h2 className="h-md mb-4">Find us online</h2>
            <Profiles />
          </div>
        </div>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 pb-10 text-base">
        <p>© {new Date().getFullYear()} Branch Pizza</p>
        <ul className="flex flex-wrap gap-x-6">
          <li>
            <Link href="/privacy">Privacy</Link>
          </li>
          <li>
            <Link href="/terms">Terms</Link>
          </li>
          <li>
            <Link href="/accessibility">Accessibility</Link>
          </li>
        </ul>
        <p>
          Website by{' '}
          <a
            href="https://adamloomismarketing.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            Adam Loomis Marketing
          </a>
        </p>
      </div>
    </footer>
  )
}
