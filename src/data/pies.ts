// The pies in the split-pizza opening. Every one is a real photo from the shop,
// cut out by hand (scripts/cut-pies.mjs). Labels only say what you can see.
export type Pie = {
  id: string
  name: string
  short: string
  ground: string
  ink: string
}

export const pies: Pie[] = [
  { id: 'old-world', name: 'Cup pepperoni', short: 'cup pepperoni', ground: '#cf1f1c', ink: '#ffffff' },
  { id: 'pepperoni-pineapple', name: 'Pepperoni and pineapple', short: 'pepperoni and pineapple', ground: '#ffd02e', ink: '#15100e' },
  { id: 'bbq-chicken-pickle', name: 'BBQ chicken with pickles', short: 'BBQ chicken with pickles', ground: '#a9c93f', ink: '#15100e' },
  { id: 'chicken-bacon-ranch', name: 'Chicken, bacon and ranch', short: 'chicken, bacon and ranch', ground: '#f6ead0', ink: '#15100e' },
  { id: 'potato', name: 'Bacon and cheddar', short: 'bacon and cheddar', ground: '#ff9a26', ink: '#15100e' },
  { id: 'pepperoni', name: 'Classic pepperoni', short: 'classic pepperoni', ground: '#15100e', ink: '#ffffff' },
]

export const pieSrc = (id: string, w: 480 | 800 | 1200) => `/images/pies/${id}-${w}.webp`
export const pieSet = (id: string) =>
  `${pieSrc(id, 480)} 480w, ${pieSrc(id, 800)} 800w, ${pieSrc(id, 1200)} 1200w`
