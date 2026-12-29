# Branch Pizza: design notes

## Brief
Branch Pizza, 34 S Vernon St, on the square in Sunbury, Ohio. The site's job: get a hungry person on a
phone to the menu, the phone number, directions or an order in one tap. Second job: make the place
unmistakable. Real shop photos only. Stack kept as it was: Vite, React, Tailwind, prerendered pages, Netlify.

## Concept card
- **Idea:** two people, one pizza. You pick your half, they pick theirs. No debate.
- **Anchor:** the shop's own line, "No debate, just delicious," and the "1/2 and 1/2 Specialty Pizza" on its register.
- **Metaphor:** a friendly pizza argument that always gets settled.
- **Signature:** the split pie. Changing a half turns the new pie in like a pan on a turntable, ground color and
  all. Scrolling pulls the halves apart, with cheese, on "No debate." One driver in `Hero.tsx` writes `--lean` and
  `--open`; everything else reads them. At rest the cut sways slightly.
- **Motion verb:** turn. Buttons flood by turning a half disc, section markers and the phone menu icon are split
  discs that turn, new pages open from the middle.
- **Screenshot:** cup pepperoni on red against pineapple on yellow.

## System
- **Color:** ink `#15100e`, white, Branch red `#cf1f1c`. Each pie brings its own ground: pineapple `#ffd02e`,
  pickle `#a9c93f`, cheddar `#ff9a26`, ranch `#f6ead0`.
- **Type:** Corben Bold for headings (soft ball-ended slab, like the logo lettering), Familjen Grotesk for the
  rest. Both self-hosted.
- **Shape:** things you press are pills and circles. Photos are square-cornered. Panels use a 2rem radius.
- **Section order (home):** split pie, tonight, 19 pies by mood, squares or triangles, reviews as an argument,
  the room, the square. A different layout each time.
- **Voice:** short questions a visitor would really ask, then the answer. No small labels above headings, no dashes.

## Rules that matter later
- Holiday hours live in `specialDays` in `src/data/site.ts`. Past dates are ignored.
- Order buttons ask `/api/ordering` whether the register has online ordering on. Off means "Call to order".
- Prices come from `src/data/pos-prices.json` (daily sync). Never type prices into pages.
- Pie labels in the hero only say what the photo shows.
