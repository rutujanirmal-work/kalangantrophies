// Version 3, section 3: the catalogue book. Scrolling turns its pages.
// Each spread: product photo on the left page; name, note, price and details on the right.
// Photos are the Version 2 product photos (copied to assets/landing-v3/catalogue).
// TODO (confirm with client): price, size and readyIn are the same DEMO values as Version 2
// (typical Indian market rates). Replace with Kalangan's real starting prices and turnaround.
import cup from '../../../assets/landing-v3/catalogue/cup.webp'
import medal from '../../../assets/landing-v3/catalogue/medal.webp'
import medalSet from '../../../assets/landing-v3/catalogue/medal-set.webp'
import acrylic from '../../../assets/landing-v3/catalogue/acrylic.webp'
import wooden from '../../../assets/landing-v3/catalogue/wooden.webp'
import shield from '../../../assets/landing-v3/catalogue/shield.webp'
import memento from '../../../assets/landing-v3/catalogue/memento.webp'
import manpatra from '../../../assets/landing-v3/catalogue/manpatra.webp'

export const V3_CATALOGUE = {
  eyebrow: 'The catalogue',
  title: 'Everything we make,',
  highlight: 'in one book.',
  coverHint: 'Scroll to open the book',
  pageHint: 'Tap the page to ask about it on WhatsApp',
  pageHintShort: 'Tap the page to ask',
  pageCta: 'Ask about this on WhatsApp',
  delivery: 'Pickup in Nigdi or delivery',
  engraving: 'Names, logo & event · English or मराठी',
  goodFor: 'Good for',
  priceNote: 'Starting price. Final price depends on size, quantity and engraving.',
  loading: 'Opening the book…',
  // Printed on the cover
  cover: {
    title: 'Kalangan',
    subtitle: 'Catalogue',
    line: 'Trophies · Medals · Mementos · Manpatra',
    place: 'Nigdi, Pune',
  },
}

export const V3_PAGES = [
  {
    id: 'cup',
    group: 'Trophies',
    name: 'Metal cup trophy',
    note: 'A classic gold cup with leaf handles on a marble base, with an engraved brass plate.',
    material: 'Metal cup · marble base',
    price: 450,
    unit: 'piece',
    size: '8 – 18 in',
    readyIn: '2–3 days',
    goodFor: ['Sports', 'Schools', 'Tournaments'],
    image: cup,
  },
  {
    id: 'medal',
    group: 'Medals',
    name: 'Winner medal',
    note: 'A large gold medal with a laurel design, on a black and gold ribbon.',
    material: 'Metal · satin ribbon',
    price: 60,
    unit: 'medal',
    size: '65 – 75 mm',
    readyIn: '2–3 days',
    goodFor: ['Chess', 'Tournaments', 'Clubs'],
    image: medal,
  },
  {
    id: 'medal-set',
    group: 'Medals',
    name: 'Medal set: 1st, 2nd, 3rd',
    note: 'Gold, silver and bronze medals with striped ribbons, engraved with your event name.',
    material: 'Metal · printed ribbon',
    price: 35,
    unit: 'medal',
    size: '50 – 70 mm',
    readyIn: '2–3 days',
    goodFor: ['Sports day', 'Races', 'Competitions'],
    image: medalSet,
  },
  {
    id: 'acrylic',
    group: 'Trophies',
    name: 'Acrylic trophy',
    note: 'Clear acrylic with gold edges on a gold base, with the text engraved into the acrylic.',
    material: 'Acrylic · metal base',
    price: 650,
    unit: 'piece',
    size: '7 – 10 in',
    readyIn: '3–4 days',
    goodFor: ['Corporate', 'Sales meets', 'Awards nights'],
    image: acrylic,
  },
  {
    id: 'wooden',
    group: 'Trophies',
    name: 'Wooden trophy',
    note: 'Polished wood with a gold shooting star and an engraved metal plate.',
    material: 'Wood · metal star',
    price: 550,
    unit: 'piece',
    size: '7 – 10 in',
    readyIn: '2–3 days',
    goodFor: ['Corporate', 'Annual day', 'Schools'],
    image: wooden,
  },
  {
    id: 'shield',
    group: 'Mementos',
    name: 'Wooden shield',
    note: 'A wooden shield with a raised gold centre plate, a star and laurels.',
    material: 'Wood · metal plate',
    price: 400,
    unit: 'piece',
    size: '8 – 12 in',
    readyIn: '2–3 days',
    goodFor: ['Annual day', 'Chief guests', 'Recognition'],
    image: shield,
  },
  {
    id: 'memento',
    group: 'Mementos',
    name: 'Glass memento',
    note: 'A thick bevelled glass block with a gold-tinted edge and an engraved message.',
    material: 'Thick glass',
    price: 600,
    unit: 'piece',
    size: '6 – 8 in',
    readyIn: '3–4 days',
    goodFor: ['Retirement', 'Service years', 'Guests'],
    image: memento,
  },
  {
    id: 'manpatra',
    group: 'Manpatra · मानपत्र',
    name: 'Framed manpatra',
    note: 'A Marathi felicitation certificate with a decorative border, in a gold frame.',
    material: 'Printed sheet · gold frame',
    price: 350,
    unit: 'piece',
    size: 'A4 / A3',
    readyIn: '1–2 days',
    goodFor: ['Felicitation', 'Satkar', 'Retirement'],
    image: manpatra,
  },
]

// The details list printed on each product page
export const CATALOGUE_DETAILS = (page) => [
  ['Size', page.size],
  ['Material', page.material],
  ['Ready in', page.readyIn],
  ['Delivery', V3_CATALOGUE.delivery],
  ['Engraving', V3_CATALOGUE.engraving],
]

export const priceLabel = (page) => `₹${page.price.toLocaleString('en-IN')}`

export const askMessage = (page) =>
  `Hi Kalangan Trophies, I saw the ${page.name} (from ₹${page.price} per ${page.unit}) in your catalogue. Could you share the options and final price?`
