import { company } from '../data/site'
import { faqs } from '../lib/seo'
import SquareMap from '../components/SquareMap'
import { Field, SiteForm } from '../components/Form'
import { HolidayNote, Hours, StatusLine } from '../components/Status'

// The values are the ones the shop's inbox already knows. Only the labels changed.
const topics = [
  { value: 'General Question', label: 'A question' },
  { value: 'Large / Group Order', label: 'A big order' },
  { value: 'Private Event', label: 'A private event' },
  { value: 'Feedback', label: 'Feedback' },
]

export default function Contact() {
  return (
    <>
      <section className="top bg-[var(--pickle)]">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-20">
          <div>
            <h1 className="h-xl">Come find us.</h1>
            <p className="lede mt-6">
              {company.address.street}, {company.address.city}, Ohio {company.address.zip}.
              <br />
              Right on the square.
            </p>
            <p className="lede mt-4 font-bold">
              <StatusLine />.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={company.mapsDir} target="_blank" rel="noopener noreferrer" className="btn">
                Get directions
              </a>
              <a href={company.phoneHref} className="btn btn-white">
                {company.phone}
              </a>
            </div>
            <div className="mt-10 max-w-[30rem]">
              <Hours />
              <HolidayNote className="mt-5 space-y-1" />
            </div>
          </div>
          <SquareMap className="w-full" />
        </div>
      </section>

      <section className="bg-white py-20 lg:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <h2 className="h-lg">Planning something?</h2>
            <p className="lede mt-6 max-w-[26rem]">
              Feeding a team, booking a party or just have a question? Send us a note. If you’re hungry right
              now, it’s quicker to{' '}
              <a href={company.phoneHref} className="link">
                call
              </a>
              .
            </p>
          </div>
          <SiteForm
            name="contact"
            button="Send it"
            thanks="Your note is on its way to the shop. If it’s about food for today, please call too so we don’t miss you."
          >
            <fieldset className="field">
              <legend>What’s it about?</legend>
              <div className="seg mt-1">
                {topics.map((t) => (
                  <label key={t.value}>
                    <input type="radio" name="subject" value={t.value} required />
                    <span>{t.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="c-name" name="name" label="Your name" required autoComplete="name" />
              <Field id="c-phone" name="phone" label="Phone" type="tel" autoComplete="tel" />
            </div>
            <Field id="c-email" name="email" label="Email" type="email" required autoComplete="email" />
            <Field id="c-msg" name="message" label="What do you need?" required rows={5} />
          </SiteForm>
        </div>
      </section>

      <section className="bg-[var(--yellow)] py-20 lg:py-32">
        <div className="wrap">
          <h2 className="h-lg">Asked and answered.</h2>
          <dl className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2 lg:mt-14">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="display h-md">{f.q}</dt>
                <dd className="mt-3 max-w-[34rem]">
                  {f.a
                    .replace(/(\d) (?=[AP]M)/g, '$1\u00a0')
                    .replace(/\) (?=\d)/g, ')\u00a0')
                    .replace(/(\d)-(?=\d)/g, '$1\u2011')}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
