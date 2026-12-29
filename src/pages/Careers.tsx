import { company } from '../data/site'
import { Field, SiteForm } from '../components/Form'

export default function Careers() {
  return (
    <>
      <section className="top bg-[var(--ink)] !pb-0 text-white">
        <div className="wrap grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
          <div className="pb-4 lg:pb-24">
            <h1 className="h-xl max-w-[10ch]">Want to work here?</h1>
            <p className="lede mt-7 max-w-[30rem]">
              Kitchen, front counter or bar, tell us where you’d fit. We may not have a spot open today, but
              we’re always glad to hear from good people who like good pizza.
            </p>
            <a href="#apply" className="btn btn-red on-dark mt-8">
              Tell us about you
            </a>
          </div>
          <img
            src="/images/pepperoni-cup-bar.webp"
            srcSet="/images/pepperoni-cup-bar-700.webp 700w, /images/pepperoni-cup-bar.webp 1200w"
            sizes="(max-width: 1023px) 92vw, 42vw"
            alt="One of our crew holding up a cup pepperoni pizza at the bar"
            width={1200}
            height={1600}
            fetchPriority="high"
            className="aspect-[4/5] w-full object-cover object-bottom lg:aspect-[5/6]"
          />
        </div>
      </section>

      <section id="apply" className="bg-white py-20 lg:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <h2 className="h-lg">Tell us about you.</h2>
            <p className="lede mt-6 max-w-[26rem]">
              It takes a couple of minutes. Rather talk in person? Stop in at {company.address.street} or call{' '}
              <a href={company.phoneHref} className="link whitespace-nowrap">
                {company.phone}
              </a>
              .
            </p>
          </div>
          <SiteForm
            name="application"
            multipart
            button="Send my application"
            thanks="Your application is on its way to the shop. If it looks like a fit, we’ll reach out. Stop in and say hi, too."
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="j-name" name="name" label="Your name" required autoComplete="name" />
              <Field id="j-phone" name="phone" label="Phone" type="tel" required autoComplete="tel" />
            </div>
            <Field id="j-email" name="email" label="Email" type="email" autoComplete="email" />
            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="j-pos" name="position" label="What job would you like?" />
              <Field id="j-av" name="availability" label="When can you work?" />
            </div>
            <Field id="j-exp" name="experience" label="Anything we should know about you?" rows={5} />
            <div className="field">
              <label htmlFor="j-res">
                Resume <span className="hint">(optional, PDF or Word)</span>
              </label>
              <input id="j-res" type="file" name="resume" accept=".pdf,.doc,.docx" />
            </div>
          </SiteForm>
        </div>
      </section>
    </>
  )
}
