import {
  company,
  openingHours,
  specialDays,
  reviews,
  ratingSummary,
  specialtyPizzas,
  buildYourOwn,
  pizzaSizes,
  startersMenu,
  subsMenu,
  type MenuGroup,
} from '../data/site'

// Production target domain (apex is the Netlify primary; www 301-redirects here).
// Canonicals, sitemap, OG and schema all point here.
export const SITE_URL = 'https://branchpizza.com'

const OG_IMAGE = '/og.jpg'

export const abs = (path: string) => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`

// Netlify serves pages with a trailing slash; keep canonical/sitemap URLs aligned.
export const pageUrl = (path: string) =>
  abs(path === '/' ? '/' : path.endsWith('/') ? path : `${path}/`)

function openingHoursSpec() {
  return openingHours.map((o) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: o.days,
    opens: o.opens,
    closes: o.closes,
  }))
}

function specialHoursSpec() {
  const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
  return Object.entries(specialDays).map(([date, d]) => ({
    '@type': 'OpeningHoursSpecification',
    name: d.label,
    validFrom: date,
    validThrough: date,
    opens: d.hours ? hhmm(d.hours.open) : '00:00',
    closes: d.hours ? hhmm(d.hours.close) : '00:00',
  }))
}

function aggregateRating() {
  return {
    '@type': 'AggregateRating',
    ratingValue: ratingSummary.value,
    reviewCount: String(ratingSummary.count),
    bestRating: '5',
    worstRating: '1',
  }
}

function reviewNodes() {
  return reviews.map((r) => ({
    '@type': 'Review',
    reviewBody: r.quote,
    author: { '@type': 'Person', name: r.name },
    reviewRating: { '@type': 'Rating', ratingValue: String(r.rating), bestRating: '5' },
  }))
}

export function restaurantSchema() {
  const a = company.address
  return {
    '@context': 'https://schema.org',
    '@type': ['Restaurant', 'Pizzeria'],
    '@id': `${SITE_URL}/#restaurant`,
    name: company.name,
    url: SITE_URL,
    image: abs(OG_IMAGE),
    logo: abs('/images/logo-dark.webp'),
    telephone: company.phone,
    priceRange: '$$',
    servesCuisine: ['Pizza', 'Italian', 'American', 'Wings', 'Subs'],
    description: company.shortBlurb,
    slogan: company.tagline,
    foundingDate: company.established,
    hasMenu: pageUrl('/menu'),
    acceptsReservations: 'False',
    menu: pageUrl('/menu'),
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.city,
      addressRegion: a.state,
      postalCode: a.zip,
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: company.geo.lat,
      longitude: company.geo.lng,
    },
    areaServed: [
      { '@type': 'City', name: 'Sunbury, OH' },
      { '@type': 'AdministrativeArea', name: 'Delaware County, OH' },
    ],
    openingHoursSpecification: openingHoursSpec(),
    specialOpeningHoursSpecification: specialHoursSpec(),
    aggregateRating: aggregateRating(),
    review: reviewNodes(),
    potentialAction: {
      '@type': 'OrderAction',
      target: company.order.online,
      deliveryMethod: 'http://purl.org/goodrelations/v1#DeliveryModePickUp',
    },
    sameAs: [
      company.social.facebook,
      company.mapsListing,
      company.social.yelp,
      company.social.tripadvisor,
    ],
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: company.name,
    publisher: { '@id': `${SITE_URL}/#restaurant` },
  }
}

// Extract a numeric price (first number) for schema Offers; undefined if none.
function parsePrice(price?: string): string | undefined {
  if (!price) return undefined
  const m = price.match(/(\d+(?:\.\d+)?)/)
  return m ? m[1] : undefined
}

function menuSectionSchema(group: MenuGroup) {
  return {
    '@type': 'MenuSection',
    name: group.title,
    ...(group.note ? { description: group.note } : {}),
    hasMenuItem: group.items.map((it) => {
      const price = parsePrice(it.price)
      return {
        '@type': 'MenuItem',
        name: it.name,
        ...(it.desc ? { description: it.desc } : {}),
        ...(price ? { offers: { '@type': 'Offer', price, priceCurrency: 'USD' } } : {}),
      }
    }),
  }
}

// Pizza items carry one Offer per available size (valid schema.org).
function pizzaOffers(prices: Partial<Record<string, string>>) {
  return Object.entries(prices)
    .filter(([, v]) => v)
    .map(([k, v]) => ({
      '@type': 'Offer',
      price: v,
      priceCurrency: 'USD',
      name: pizzaSizes.find((s) => s.key === k)?.label ?? k,
    }))
}

function pizzaMenuSection() {
  return {
    '@type': 'MenuSection',
    name: 'Specialty Pies & Build Your Own',
    hasMenuItem: [
      ...specialtyPizzas.map((p) => ({
        '@type': 'MenuItem',
        name: p.name,
        description: p.desc,
        offers: pizzaOffers(p.prices),
      })),
      {
        '@type': 'MenuItem',
        name: 'Build Your Own Pizza',
        description: `Choose your size and toppings. ${buildYourOwn.toppings}`,
        offers: pizzaOffers(buildYourOwn.prices),
      },
    ],
  }
}

export function menuSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    '@id': `${SITE_URL}/menu/#menu`,
    name: 'Branch Pizza Menu',
    url: pageUrl('/menu'),
    inLanguage: 'en-US',
    provider: { '@id': `${SITE_URL}/#restaurant` },
    hasMenuSection: [
      pizzaMenuSection(),
      ...startersMenu.map(menuSectionSchema),
      ...subsMenu.map(menuSectionSchema),
    ],
  }
}

const FAQS = [
  {
    q: 'Can we get half and half?',
    a: 'Yes. Pick two pies and we’ll put them on one pizza, half each. Just ask when you order.',
  },
  {
    q: 'What are your hours?',
    a: 'We’re open Monday 4 to 9 PM, Tuesday through Thursday 11 AM to 9 PM, Friday 11 AM to 10 PM, Saturday 4 to 10 PM, and Sunday 4 to 9 PM.',
  },
  {
    q: 'Where are you?',
    a: 'We’re at 34 S Vernon St in downtown Sunbury, Ohio, right on the square.',
  },
  {
    q: 'How do I order?',
    a: 'Call us at (740) 965-3383, then come pick it up.',
  },
  {
    q: 'Do you have a gluten-free crust?',
    a: 'We have a 12″ cauliflower crust, and most of our pies come on it. If you have an allergy, tell us when you order. Our kitchen makes regular crust too.',
  },
  {
    q: 'What should I try first?',
    a: 'The Old World. The pepperoni curls up in the oven and crisps around the edges, so every piece is a tiny crunchy cup.',
  },
]

function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

function breadcrumb(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: pageUrl(it.path),
    })),
  }
}

export const faqs = FAQS

export type PageMeta = {
  title: string
  description: string
  canonical: string
  ogImage: string
  jsonLd: object[]
}

export function getPageMeta(rawPath: string): PageMeta {
  const path = rawPath !== '/' ? rawPath.replace(/\/$/, '') : '/'
  const ogImage = abs(OG_IMAGE)

  switch (path) {
    case '/':
      return {
        title: 'Branch Pizza | Pizza in Sunbury, OH | No Debate, Just Delicious',
        description:
          'Pizza on the square in Sunbury, OH. Crispy cup pepperoni, 19 specialty pies, half and half if you can’t agree, wings, subs and a full bar. (740) 965-3383.',
        canonical: pageUrl('/'),
        ogImage,
        jsonLd: [restaurantSchema(), websiteSchema(), faqSchema()],
      }
    case '/menu':
      return {
        title: 'Menu and Prices | Branch Pizza, Sunbury OH',
        description:
          'The full Branch Pizza menu with prices: 19 specialty pies, build your own, garlic knots, wings, subs, salads, dinners and the bar. Sunbury, OH. (740) 965-3383.',
        canonical: pageUrl('/menu'),
        ogImage,
        jsonLd: [
          restaurantSchema(),
          menuSchema(),
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Menu', path: '/menu' },
          ]),
        ],
      }
    case '/about':
      return {
        title: 'Our Story | Branch Pizza in Sunbury, OH, Est. 1977',
        description:
          'Meet Branch Pizza, the women-owned pizza place on the square in Sunbury, Ohio. Est. 1977 and known for pepperoni that curls into crispy little cups.',
        canonical: pageUrl('/about'),
        ogImage,
        jsonLd: [
          restaurantSchema(),
          {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            url: pageUrl('/about'),
            about: { '@id': `${SITE_URL}/#restaurant` },
          },
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Our Story', path: '/about' },
          ]),
        ],
      }
    case '/contact':
      return {
        title: 'Hours, Directions and Contact | Branch Pizza, Sunbury OH',
        description: `Branch Pizza is at ${company.addressOneLine}. See our hours, get directions, call ${company.phone} or send us a note about a big order.`,
        canonical: pageUrl('/contact'),
        ogImage,
        jsonLd: [
          restaurantSchema(),
          faqSchema(),
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            url: pageUrl('/contact'),
            about: { '@id': `${SITE_URL}/#restaurant` },
          },
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ],
      }
    case '/careers':
      return {
        title: 'Jobs at Branch Pizza | Sunbury, OH',
        description:
          'Want to work at a pizza place on the square in Sunbury? Kitchen, front counter or bar, tell us about yourself and send your application online.',
        canonical: pageUrl('/careers'),
        ogImage,
        jsonLd: [
          restaurantSchema(),
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Careers', path: '/careers' },
          ]),
        ],
      }
    case '/privacy':
      return {
        title: 'Privacy Policy | Branch Pizza',
        description:
          'How Branch Pizza collects, uses, and protects information submitted through this website.',
        canonical: pageUrl('/privacy'),
        ogImage,
        jsonLd: [breadcrumb([{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy' }])],
      }
    case '/terms':
      return {
        title: 'Terms of Service | Branch Pizza',
        description: 'The terms that govern your use of the Branch Pizza website.',
        canonical: pageUrl('/terms'),
        ogImage,
        jsonLd: [breadcrumb([{ name: 'Home', path: '/' }, { name: 'Terms of Service', path: '/terms' }])],
      }
    case '/accessibility':
      return {
        title: 'Accessibility Statement | Branch Pizza',
        description:
          'Our commitment to making the Branch Pizza website accessible to everyone, and how to reach us about accessibility.',
        canonical: pageUrl('/accessibility'),
        ogImage,
        jsonLd: [breadcrumb([{ name: 'Home', path: '/' }, { name: 'Accessibility', path: '/accessibility' }])],
      }
    default:
      return {
        title: 'Page Not Found | Branch Pizza',
        description:
          'That page isn’t here. The pizza is, though. See the Branch Pizza menu or call (740) 965-3383.',
        canonical: pageUrl(path),
        ogImage,
        jsonLd: [restaurantSchema()],
      }
  }
}

export const ALL_ROUTES: string[] = [
  '/',
  '/menu',
  '/about',
  '/careers',
  '/contact',
  '/privacy',
  '/terms',
  '/accessibility',
]
