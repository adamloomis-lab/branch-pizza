// Moods for the "what are you in the mood for" filter, taken from each pie's
// ingredients on the menu.
export const moods = ['Pepperoni', 'Chicken', 'Bacon', 'Spicy', 'No meat', 'White sauce'] as const
export type Mood = (typeof moods)[number]

export const pieMoods: Record<string, Mood[]> = {
  'Chicago Classic Pie': ['No meat', 'White sauce'],
  "Founder's Favorite": ['Bacon'],
  Potato: ['Bacon', 'White sauce'],
  Supreme: ['Pepperoni'],
  Taco: ['Spicy'],
  'Old World': ['Pepperoni'],
  Stromboli: ['Pepperoni', 'White sauce'],
  'Veggie Deluxe': ['No meat'],
  'BBQ Chicken': ['Chicken'],
  'Buffalo Chicken': ['Chicken', 'Spicy'],
  'Chicken Bacon Ranch': ['Chicken', 'Bacon', 'White sauce'],
  'Four Cheese': ['No meat'],
  Hawaiian: ['Bacon'],
  "Meat Lover's": ['Pepperoni', 'Bacon'],
  'BLT Pizza': ['Bacon', 'White sauce'],
  'Stingin’ Pep': ['Pepperoni', 'Spicy'],
  'Pickleback Pie': ['No meat', 'White sauce'],
  Tomozzarella: ['No meat', 'White sauce'],
  'Kibler Special': ['Pepperoni'],
}

export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
