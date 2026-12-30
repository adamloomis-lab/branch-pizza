// All site content for Branch Pizza. Single source of truth consumed by pages,
// components, and the SEO/JSON-LD layer.
//
// PRICES are overlaid from pos-prices.json (auto-synced daily from the Heartland
// POS by scripts/pos-sync). The hand-coded values below are the fallback, so the
// site always renders correct prices even if a sync hasn't run. See docs/POS-SYNC.md.
import posPricesRaw from './pos-prices.json'

const posPrices = posPricesRaw as Record<string, unknown>

export const company = {
  name: 'Branch Pizza',
  shortName: 'Branch Pizza',
  tagline: 'No Debate, Just Delicious',
  established: '1977',
  // One-liner used in hero / meta.
  shortBlurb:
    'Pizza on the square in Sunbury, Ohio. Crispy cup pepperoni, 19 specialty pies, half and half if you can’t agree, plus garlic knots, wings, subs, beer and wine.',
  phone: '(740) 965-3383',
  phoneHref: 'tel:+17409653383',
  smsHref: 'sms:+17409653383',
  address: {
    street: '34 S Vernon St',
    city: 'Sunbury',
    state: 'OH',
    zip: '43074',
  },
  addressOneLine: '34 S Vernon St, Sunbury, OH 43074',
  geo: { lat: 40.242287, lng: -82.858145 },
  // Google Places id, powers the live reviews function + maps deep links.
  placeId: 'ChIJtX4d8NFZOIgRqvCIGTKnsR4',
  mapsDir:
    'https://www.google.com/maps/dir/?api=1&destination=Branch+Pizza+34+S+Vernon+St+Sunbury+OH+43074',
  // The shop's own Google Business listing. All four profiles below were checked
  // against the address and phone number on 2026-12-29.
  mapsListing: 'https://maps.google.com/?cid=2211732725634232490',
  social: {
    facebook: 'https://www.facebook.com/BranchPizza/',
    yelp: 'https://www.yelp.com/biz/branch-pizza-sunbury',
    tripadvisor:
      'https://www.tripadvisor.com/Restaurant_Review-g51027-d403255-Reviews-Branch_Pizza-Sunbury_Ohio.html',
  },
  // Online ordering, Heartland is the restaurant's own system (no commission).
  order: {
    online: 'https://branchpizzasunbury.hrpos.heartland.us/menu',
  },
} as const

// ---------------------------------------------------------------------------
// Hours. dow matches Date.getDay() (0 = Sun).
// ---------------------------------------------------------------------------
export const hours = [
  { day: 'Sunday', short: 'Sun', dow: 0, time: '4 to 9 PM' },
  { day: 'Monday', short: 'Mon', dow: 1, time: '4 to 9 PM' },
  { day: 'Tuesday', short: 'Tue', dow: 2, time: '11 AM to 9 PM' },
  { day: 'Wednesday', short: 'Wed', dow: 3, time: '11 AM to 9 PM' },
  { day: 'Thursday', short: 'Thu', dow: 4, time: '11 AM to 9 PM' },
  { day: 'Friday', short: 'Fri', dow: 5, time: '11 AM to 10 PM' },
  { day: 'Saturday', short: 'Sat', dow: 6, time: '4 to 10 PM' },
]

// Structured open/close ranges (minutes since midnight, restaurant-local time)
// for the live "Open Now" indicator. dow matches Date.getDay() (0 = Sun).
export const hoursTimezone = 'America/New_York'
export const hoursRanges: Record<number, { open: number; close: number }> = {
  0: { open: 16 * 60, close: 21 * 60 }, // Sun 4–9
  1: { open: 16 * 60, close: 21 * 60 }, // Mon 4–9
  2: { open: 11 * 60, close: 21 * 60 }, // Tue 11–9
  3: { open: 11 * 60, close: 21 * 60 }, // Wed 11–9
  4: { open: 11 * 60, close: 21 * 60 }, // Thu 11–9
  5: { open: 11 * 60, close: 22 * 60 }, // Fri 11–10
  6: { open: 16 * 60, close: 22 * 60 }, // Sat 4–10
}

// Days that differ from the regular week, keyed by Sunbury's calendar date.
// `null` means closed all day. Source: the shop's Facebook post of Dec 28, 2026.
// Old dates are ignored automatically; add the next holiday here.
export type SpecialDay = { label: string; hours: { open: number; close: number } | null }
export const specialDays: Record<string, SpecialDay> = {
  '2026-12-31': { label: 'New Year’s Eve', hours: { open: 11 * 60, close: 21 * 60 } },
  '2027-01-01': { label: 'New Year’s Day', hours: null },
}

// Schema.org openingHoursSpecification
export const openingHours = [
  { days: ['Tuesday', 'Wednesday', 'Thursday'], opens: '11:00', closes: '21:00' },
  { days: ['Friday'], opens: '11:00', closes: '22:00' },
  { days: ['Saturday'], opens: '16:00', closes: '22:00' },
  { days: ['Sunday', 'Monday'], opens: '16:00', closes: '21:00' },
]

// ---------------------------------------------------------------------------
// MENU, transcribed from the in-house menu boards. Single prices are exact;
// the multi-size pizza grids are for reference, confirm current pricing on the
// live online-ordering menu.
// ---------------------------------------------------------------------------
export type MenuItem = { name: string; price?: string; desc?: string }
export type MenuGroup = { title: string; note?: string; items: MenuItem[] }

// Pizza sizes, the source of truth for the interactive size picker on the menu.
// `gf` is the 12″ gluten-free cauliflower crust (a different crust, not a size).
export type PizzaSizeKey = '10' | '12' | '14' | '16' | 'gf'
export const pizzaSizes: { key: PizzaSizeKey; label: string; sub: string }[] = [
  { key: '10', label: '10″', sub: 'Small' },
  { key: '12', label: '12″', sub: 'Medium' },
  { key: '14', label: '14″', sub: 'Large' },
  { key: '16', label: '16″', sub: 'X-Large' },
  { key: 'gf', label: '12″ GF', sub: 'Cauli' },
]

export type SpecialtyPizza = {
  name: string
  desc: string
  prices: Partial<Record<PizzaSizeKey, string>>
}

const specialtyPizzasRaw: SpecialtyPizza[] = [
  {
    name: 'Chicago Classic Pie',
    prices: { '10': '16.25', '12': '20.00', '14': '24.50', '16': '28.75', gf: '23.50' },
    desc: 'Signature garlic butter sauce, mozzarella, broccoli, spinach and grated Romano with an additional top crust.',
  },
  {
    name: "Founder's Favorite",
    prices: { '10': '14.50', '12': '17.75', '14': '20.95', '16': '26.00', gf: '21.95' },
    desc: 'Mozzarella, cheddar, mushroom, bacon and grated Romano.',
  },
  {
    name: 'Potato',
    prices: { '10': '14.50', '12': '16.75', '14': '21.95', '16': '27.00', gf: '19.75' },
    desc: 'Mashed potatoes, signature garlic butter sauce, mozzarella, cheddar and bacon. Served with sour cream.',
  },
  {
    name: 'Supreme',
    prices: { '10': '15.75', '12': '18.75', '14': '23.95', '16': '27.00', gf: '21.50' },
    desc: 'Mozzarella, pepperoni, Italian sausage, mushroom, green pepper, onions and grated Romano.',
  },
  {
    name: 'Taco',
    prices: { '10': '15.50', '12': '17.50', '14': '22.75', '16': '25.75', gf: '20.50' },
    desc: 'Signature enchilada sauce, mozzarella, cheddar, chorizo sausage, onions, jalapeños, lettuce, tomatoes and grated Romano. Served with sour cream and salsa.',
  },
  {
    name: 'Old World',
    prices: { '10': '13.50', '12': '16.75', '14': '20.95', '16': '25.95', gf: '19.75' },
    desc: 'Red sauce, mozzarella, smoked provolone, grated Romano and the pepperoni that curls into crispy little cups.',
  },
  {
    name: 'Stromboli',
    prices: { '10': '14.00', '12': '16.25', '14': '18.50', '16': '20.50' },
    desc: 'Signature garlic butter sauce with a blend of spices, mozzarella, original pepperoni and grated Romano. Served with our signature red sauce for dipping. Additional toppings available with an upcharge.',
  },
  {
    name: 'Veggie Deluxe',
    prices: { '10': '14.50', '12': '17.75', '14': '20.85', '16': '24.95', gf: '19.75' },
    desc: 'Mozzarella, mushrooms, green peppers, onions, black olives, Roma tomatoes and grated Romano.',
  },
  {
    name: 'BBQ Chicken',
    prices: { '10': '14.50', '12': '17.95', '14': '22.95', '16': '25.95', gf: '19.75' },
    desc: 'Signature BBQ sauce, mozzarella, cheddar, grilled chicken, onions and grated Romano.',
  },
  {
    name: 'Buffalo Chicken',
    prices: { '10': '14.50', '12': '17.95', '14': '22.95', '16': '25.95', gf: '19.75' },
    desc: 'Signature mild sauce, ranch, mozzarella, cheddar, grilled chicken, onions and grated Romano.',
  },
  {
    name: 'Chicken Bacon Ranch',
    prices: { '10': '13.50', '12': '16.75', '14': '20.95', '16': '24.95', gf: '19.75' },
    desc: 'Ranch for the sauce, mozzarella, grilled chicken, bacon and grated Romano.',
  },
  {
    name: 'Four Cheese',
    prices: { '10': '13.50', '12': '16.75', '14': '20.95', '16': '24.95', gf: '20.95' },
    desc: 'Mozzarella, smoked provolone, shaved parmesan and grated Romano.',
  },
  {
    name: 'Hawaiian',
    prices: { '10': '13.50', '12': '16.75', '14': '20.95', '16': '25.95', gf: '19.75' },
    desc: 'Mozzarella, bacon, smoked ham, pineapple and grated Romano.',
  },
  {
    name: "Meat Lover's",
    prices: { '10': '14.50', '12': '18.75', '14': '23.95', '16': '27.00', gf: '22.95' },
    desc: 'Mozzarella, pepperoni, Italian sausage, smoked ham, bacon and grated Romano.',
  },
  {
    name: 'BLT Pizza',
    prices: { '10': '13.50', '12': '16.75', '14': '19.75', '16': '22.95', gf: '18.95' },
    desc: 'Mayo for the sauce, mozzarella, bacon, lettuce and tomato.',
  },
  {
    name: 'Stingin’ Pep',
    prices: { '10': '14.25', '12': '17.75', '14': '19.50', '16': '21.75', gf: '17.75' },
    desc: 'Signature red sauce and mozzarella topped with a generous layer of crispy pepperoni, a bold drizzle of stingin’ honey garlic and a sprinkle of crushed red pepper flakes for the perfect kick.',
  },
  {
    name: 'Pickleback Pie',
    prices: { '10': '14.25', '12': '17.75', '14': '19.50', '16': '21.75', gf: '17.25' },
    desc: 'Drizzled with garlic butter and cool ranch, then loaded with mozzarella and crowned with zesty pickle slices.',
  },
  {
    name: 'Tomozzarella',
    prices: { '10': '14.25', '12': '17.75', '14': '19.50', '16': '21.75', gf: '17.25' },
    desc: 'A buttery garlic crust layered with vine-ripened Roma tomatoes and covered in melty mozzarella.',
  },
  {
    name: 'Kibler Special',
    prices: { '10': '16.25', '12': '19.50', '14': '23.00', '16': '27.00', gf: '23.95' },
    desc: 'Thin crust, mozzarella, original pepperoni, Old World pepperoni, Italian sausage and extra mozzarella with grated Romano. Cooked extra crisp.',
  },
]

const buildYourOwnRaw = {
  prices: { '10': '10.25', '12': '13.50', '14': '15.00', '16': '17.00', gf: '17.25' } as Record<PizzaSizeKey, string>,
  toppings:
    'Mozzarella, provolone, cheddar, shredded parmesan, grated Romano, pepperoni, Old World pepperoni, Italian sausage, pinched Italian sausage, smoked ham, salami, bacon, capicola, homemade meatballs, grilled chicken, onions, red onions, green peppers, broccoli, spinach, mushrooms, banana peppers, green olives, black olives, jalapeños, tomatoes, pineapple and pickles.',
  note: 'Additional charge to add toppings or make it Chicago style.',
}

const startersMenuRaw: MenuGroup[] = [
  {
    title: 'Starters',
    items: [
      { name: 'Bosco Sticks', price: '7.00', desc: 'Served with sauce.' },
      { name: 'Breadsticks', price: '5.50', desc: 'Served with pizza sauce.' },
      { name: 'Breadsticks with Cheese', price: '7.00', desc: 'Served with pizza sauce.' },
      { name: 'Garlic Knots', price: '5 for 6.00 · 10 for 11.00', desc: 'Served with sauce.' },
      { name: 'Garlic Bread', price: '5.50' },
      { name: 'Garlic Bread with Cheese', price: '7.00' },
      { name: 'Mozzarella Sticks', price: '7.55', desc: 'Served with pizza sauce.' },
      { name: 'Mac & Cheese Bites', price: '7.55', desc: 'Served with pizza sauce.' },
      { name: 'Potato Skins', price: '7.55', desc: 'Served with sour cream.' },
      { name: 'Beer Battered Pickles', price: '7.60', desc: 'Served with chipotle ranch.' },
      { name: 'Chicken Tenders', price: '6.75' },
      { name: 'Side of Fries', price: '4.50' },
      { name: 'Meatball (plain)', price: '3.00' },
      { name: 'Meatball with Pizza Sauce & Mozzarella', price: '4.75' },
      { name: 'Chips', price: '1.30' },
    ],
  },
  {
    title: 'Salads',
    note: 'Served with your choice of dressing. Extra dressing available. Add grilled chicken: small $2.00, large $2.85.',
    items: [
      {
        name: 'House Salad',
        price: 'Small 6.50 · Large 8.50',
        desc: 'Lettuce, mozzarella, pepperoni, smoked ham, black olives and banana peppers. Served with dressing of choice.',
      },
      {
        name: 'Caesar Salad',
        price: 'Small 6.25 · Large 8.50',
        desc: 'Romaine lettuce, shredded parmesan, croutons and creamy Caesar dressing.',
      },
      {
        name: 'Grilled Chicken Salad',
        price: 'Small 8.00 · Large 9.75',
        desc: 'Lettuce, mozzarella, black olives, banana peppers and grilled chicken. Served with dressing of choice.',
      },
    ],
  },
  {
    title: 'Wings',
    note: 'Served in the sauce or dry rub of your choice.',
    items: [
      { name: 'Traditional Wings', price: '10 pc 19.75 · 20 pc 35.50' },
      { name: 'Flats', price: '10 pc 21.25 · 20 pc 37.00' },
      { name: 'Drummies', price: '10 pc 21.25 · 20 pc 37.00' },
      { name: 'Boneless Wings', price: '12 pc 16.75 · 24 pc 31.25' },
    ],
  },
]

// Flavor lists, shown as prominent chip cards on the menu.
export const saladDressings = [
  'House Italian', 'Caesar', 'Buttermilk Ranch', 'Honey French',
  'Blue Cheese', 'Thousand Island', 'Honey Mustard', 'Balsamic Vinaigrette',
]
export const wingSauces = [
  'BBQ', 'Citrus Chipotle', 'Mild', 'Hot', 'Garlic Parmesan',
  'Kickin’ Bourbon', 'Stingin’ Honey Garlic', 'Teriyaki', 'BQ Sauce (Mild & Garlic Parm)',
]
export const wingDryRubs = [
  'Caribbean Jerk', 'Sweet Habanero', 'Cajun', 'Chipotle Carolina', 'JJ’s Heat Fixins',
]

const subsMenuRaw: MenuGroup[] = [
  {
    title: 'Subs',
    items: [
      {
        name: 'Italian Sub',
        price: '9.50',
        desc: 'Smoked ham, hard salami, capicola ham, provolone, lettuce, tomatoes, red onions, banana peppers and Italian dressing.',
      },
      {
        name: 'Ham & Cheese Sub',
        price: '9.50',
        desc: 'Smoked ham, provolone, lettuce, tomatoes, red onions, banana peppers and Italian dressing.',
      },
      {
        name: 'Pizza Sub',
        price: '9.50',
        desc: 'Signature pizza sauce, provolone, pepperoni and grated Romano. Served open-faced.',
      },
      {
        name: 'Meatball Sub',
        price: '9.50',
        desc: 'Homemade meatballs topped with signature pizza sauce, provolone and grated Romano.',
      },
      {
        name: 'Turkey Sub',
        price: '9.50',
        desc: 'Smoked honey-roasted turkey breast, provolone, lettuce, tomato, red onions, banana peppers and Italian dressing.',
      },
      {
        name: 'Turkey Sub with Bacon',
        price: '10.50',
        desc: 'Smoked honey-roasted turkey breast, bacon, provolone, lettuce, tomato, red onions, banana peppers and Italian dressing.',
      },
      {
        name: 'Steak Sub',
        price: '9.50',
        desc: 'Large steak patty, provolone, lettuce, tomato, red onions, banana peppers and Italian dressing.',
      },
      {
        name: 'Chicken Parmesan Sub',
        price: '9.50',
        desc: 'Chicken tenders, signature pizza sauce, provolone and grated Romano.',
      },
      {
        name: 'Grilled Chicken Sub',
        price: '9.50',
        desc: 'Grilled chicken, green peppers, onions, provolone, lettuce, tomatoes and Italian dressing.',
      },
      {
        name: 'Buffalo Chicken Sub',
        price: '9.50',
        desc: 'Chicken tenders, provolone, cheddar and signature buffalo sauce.',
      },
      {
        name: 'Veggie Sub',
        price: '9.50',
        desc: 'Mushrooms, green peppers, onions, provolone, black olives, lettuce, tomatoes and Italian dressing.',
      },
      { name: 'BLT Sub', price: '9.50', desc: 'Bacon, provolone, lettuce, tomato and mayo.' },
    ],
  },
  {
    title: 'Dinners',
    items: [
      { name: 'Lasagna Dinner', price: '14.00', desc: 'Served with garlic bread and side salad.' },
      { name: 'Lasagna', price: '8.00' },
      {
        name: 'Spaghetti & Meatball Dinner',
        price: '14.00',
        desc: 'Served with garlic bread and side salad.',
      },
      { name: 'Spaghetti & Meatball', price: '8.00' },
      { name: 'Chicken Tenders with Fries', price: '11.25' },
    ],
  },
  {
    title: 'Specials',
    items: [
      {
        name: 'Family Special',
        price: '34.50',
        desc: 'A 16″ one-topping pizza served with 2 Italian subs and your choice of 2-liter.',
      },
    ],
  },
  {
    title: 'Dessert',
    items: [
      { name: 'Chocolate Brownie Cheesecake', price: '6.00' },
      { name: 'Blueberry Cheesecake', price: '6.00' },
      { name: 'Cookies', price: '3.45', desc: 'Sugar cookie with frosting or chocolate chip.' },
    ],
  },
  {
    title: 'Beverages',
    note: 'Coke products.',
    items: [
      {
        name: 'Fountain Drink',
        price: '2.70',
        desc: 'Coke, Diet Coke, Cherry Coke, Sprite, Barq’s Root Beer or lemonade.',
      },
      {
        name: '2-Liter',
        price: '3.99',
        desc: 'Coke, Diet Coke, Coke Zero, Sprite, Orange Fanta or Barq’s Root Beer.',
      },
      {
        name: 'Canned Pop',
        price: '1.99',
        desc: 'Coke, Diet Coke, Coke Zero, Sprite, Barq’s or Orange Fanta.',
      },
      { name: 'Iced Tea', price: '3.50' },
      { name: 'Red Bull', price: '3.50' },
      { name: 'Dasani Water', price: '3.00', desc: '20 oz.' },
    ],
  },
]

// ---------------------------------------------------------------------------
// Price overlay, applies pos-prices.json (keyed by our item name) over the
// hand-coded defaults above. Object value -> a pizza's size map; string value
// -> a single/composed price. Missing key -> keep the default.
// ---------------------------------------------------------------------------
function pizzaPrices(name: string, fallback: SpecialtyPizza['prices']): SpecialtyPizza['prices'] {
  const o = posPrices[name]
  return o && typeof o === 'object' ? (o as SpecialtyPizza['prices']) : fallback
}
function applyGroup(g: MenuGroup): MenuGroup {
  return {
    ...g,
    items: g.items.map((it) => {
      const o = posPrices[it.name]
      return typeof o === 'string' ? { ...it, price: o } : it
    }),
  }
}

export const specialtyPizzas: SpecialtyPizza[] = specialtyPizzasRaw.map((p) => ({
  ...p,
  prices: pizzaPrices(p.name, p.prices),
}))

export const buildYourOwn = {
  ...buildYourOwnRaw,
  prices: (posPrices['Build Your Own'] as Record<PizzaSizeKey, string>) ?? buildYourOwnRaw.prices,
}

export const startersMenu: MenuGroup[] = startersMenuRaw.map(applyGroup)
export const subsMenu: MenuGroup[] = subsMenuRaw.map(applyGroup)

// Beer & wine, shown as simple lists. There is no sit-down bar.
// Each drink carries a style so the menu can color-code and tag it.
export type Drink = { name: string; style: string }
export const barMenu: { beer: Drink[]; wine: Drink[] } = {
  beer: [
    { name: 'Michelob Ultra', style: 'Light Lager' },
    { name: 'Michelob Ultra Zero', style: 'Alcohol Free' },
    { name: 'Budweiser', style: 'Lager' },
    { name: 'Bud Light', style: 'Light Lager' },
    { name: 'Miller Lite', style: 'Light Lager' },
    { name: 'Miller 64', style: 'Light Lager' },
    { name: 'Coors Light', style: 'Light Lager' },
    { name: 'Garage Beer', style: 'Light Lager' },
    { name: 'Modelo', style: 'Lager' },
    { name: 'Corona', style: 'Lager' },
    { name: 'Goose Island', style: 'IPA' },
    { name: 'Yuengling', style: 'Amber Lager' },
    { name: 'Yuengling Flight', style: 'Light Lager' },
    { name: 'Busch Light', style: 'Light Lager' },
    { name: 'Blue Moon', style: 'Wheat' },
    { name: 'Peroni', style: 'Lager' },
    { name: 'Moretti', style: 'Lager' },
    { name: 'Kona Big Wave', style: 'Golden Ale' },
    { name: 'Truly', style: 'Seltzer' },
    { name: 'High Noon', style: 'Seltzer' },
    { name: 'Angry Orchard', style: 'Cider' },
    { name: 'CBC IPA', style: 'IPA' },
    { name: 'BrewDog Elvis Juice', style: 'IPA' },
    { name: 'White Claw', style: 'Seltzer' },
    { name: 'Seasonal Ale', style: 'Seasonal' },
  ],
  wine: [
    { name: 'Pinot Noir', style: 'Red' },
    { name: 'Pinot Grigio', style: 'White' },
    { name: 'Sutter Home White Zinfandel', style: 'Blush' },
  ],
}

// ---------------------------------------------------------------------------
// Google reviews. Word for word, sometimes shortened to one passage. The total
// and rating refresh from /api/reviews at runtime; these are the fallback.
// ---------------------------------------------------------------------------
export const ratingSummary = { value: '4.5', count: 185 }

export const reviews = [
  {
    name: 'Kirsten Ayres',
    rating: 5,
    quote: 'So delicious it was hard to let it cool down, but worth every mouth burn!',
  },
  {
    name: 'Stacy Ross',
    rating: 5,
    quote:
      'We had the Old World pizza and we agree that it’s some of the best we’ve had in quite a while.',
  },
  {
    name: 'Monica Odum',
    rating: 5,
    quote:
      'Garlic knots were FRESH and the seasoning was perfect! You can tell they prepare those in house.',
  },
  {
    name: 'Kerry-Beth Golliver',
    rating: 5,
    quote:
      'We wanted a place to eat dinner and we fell into this place. SO GLAD WE DID. It was absolutely delicious.',
  },
  {
    name: 'J L',
    rating: 5,
    quote:
      'You can actually taste each of the ingredients on the pizza. The sauce, cheese and toppings all have great flavor.',
  },
  {
    name: 'Steve Newbauer',
    rating: 5,
    quote: 'Fantastic pies, try the homemade hot honey!',
  },
]
