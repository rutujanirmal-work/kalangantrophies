// Products section (Version 2). Demo photos in src/assets/landing-v2/products/ (replace with
// real photos, same names).
// TODO (confirm with client): price, size, material and readyIn are DEMO values based on
// typical Indian market rates (IndiaMART / TradeIndia listings, Dec 2026). Replace with
// Kalangan's real starting prices and usual turnaround before going live.
import cup from '../../../assets/landing-v2/products/cup.webp'
import wooden from '../../../assets/landing-v2/products/wooden.webp'
import acrylic from '../../../assets/landing-v2/products/acrylic.webp'
import medalSet from '../../../assets/landing-v2/products/medal-set.webp'
import medal from '../../../assets/landing-v2/products/medal.webp'
import memento from '../../../assets/landing-v2/products/memento.webp'
import shield from '../../../assets/landing-v2/products/shield.webp'
import manpatra from '../../../assets/landing-v2/products/manpatra.webp'

export const V2_PRODUCTS_HEADING = {
  eyebrow: 'Our products',
  title: 'Pick a piece.',
  highlight: 'We’ll make it yours.',
  text: 'Browse by type, open any piece to zoom right into the engraving, and shortlist what you like. Send the whole list to us on WhatsApp in one tap.',
}

// The three-step guide beside the heading; each step ticks off when the visitor does it
export const PRODUCTS_GUIDE = {
  label: 'How it works',
  count: (n) => (n ? `${n} in your list` : 'List empty'),
  send: 'Send',
  steps: [
    { title: 'Open a piece', text: 'Zoom right into the engraving' },
    { title: 'Tap + to shortlist', text: 'Pick quantities as you go' },
    { title: 'Send your list', text: 'One WhatsApp message to us' },
  ],
}

export const PRODUCT_TABS = [
  { id: 'all', label: 'All' },
  { id: 'trophies', label: 'Trophies' },
  { id: 'medals', label: 'Medals' },
  { id: 'mementos', label: 'Mementos' },
  { id: 'manpatra', label: 'Manpatra' },
]

export const V2_PRODUCTS = [
  {
    id: 'metal-cup',
    price: 450,
    unit: 'piece',
    size: '8 – 18 in',
    material: 'Metal cup, marble base',
    readyIn: '2–3 days',
    name: 'Metal cup trophy',
    category: 'trophies',
    image: cup,
    blurb: 'A classic gold cup with leaf handles on a marble base, with an engraved brass plate.',
    sample: 'CHAMPIONS · Inter-School Cricket 2026',
    goodFor: ['Sports', 'Schools', 'Tournaments'],
  },
  {
    id: 'wooden-star',
    price: 550,
    unit: 'piece',
    size: '7 – 10 in',
    material: 'Wood, metal star',
    readyIn: '2–3 days',
    name: 'Wooden star trophy',
    category: 'trophies',
    image: wooden,
    blurb: 'Polished wood with a gold shooting star and an engraved metal plate.',
    sample: 'BEST EMPLOYEE · Excellence Award 2026',
    goodFor: ['Corporate', 'Annual day', 'Schools'],
  },
  {
    id: 'acrylic-flame',
    price: 650,
    unit: 'piece',
    size: '7 – 10 in',
    material: 'Acrylic, metal base',
    readyIn: '3–4 days',
    name: 'Acrylic flame trophy',
    category: 'trophies',
    image: acrylic,
    blurb: 'Clear acrylic with gold edges on a gold base, with the text engraved into the acrylic.',
    sample: 'OUTSTANDING PERFORMANCE · Annual Sales Meet 2026',
    goodFor: ['Corporate', 'Sales meets', 'Awards nights'],
  },
  {
    id: 'medal-set',
    price: 35,
    unit: 'medal',
    size: '50 – 70 mm',
    material: 'Metal, printed ribbon',
    readyIn: '2–3 days',
    name: 'Medal set (1st, 2nd, 3rd)',
    category: 'medals',
    image: medalSet,
    blurb: 'Gold, silver and bronze medals with striped ribbons, engraved with your event name.',
    sample: '1st · 2nd · 3rd · District Athletics 2026',
    goodFor: ['Sports day', 'Races', 'Competitions'],
  },
  {
    id: 'winner-medal',
    price: 60,
    unit: 'medal',
    size: '65 – 75 mm',
    material: 'Metal, satin ribbon',
    readyIn: '2–3 days',
    name: 'Winner medal',
    category: 'medals',
    image: medal,
    blurb: 'A large gold medal with a laurel design and a black and gold ribbon.',
    sample: 'WINNER · State Chess Open 2026',
    goodFor: ['Chess', 'Tournaments', 'Clubs'],
  },
  {
    id: 'glass-memento',
    price: 600,
    unit: 'piece',
    size: '6 – 8 in',
    material: 'Thick glass',
    readyIn: '3–4 days',
    name: 'Glass memento',
    category: 'mementos',
    image: memento,
    blurb: 'A thick bevelled glass block with a gold-tinted edge and engraved message.',
    sample: 'In appreciation of 25 Years of Dedicated Service',
    goodFor: ['Retirement', 'Service years', 'Guests'],
  },
  {
    id: 'wooden-shield',
    price: 400,
    unit: 'piece',
    size: '8 – 12 in',
    material: 'Wood, metal plate',
    readyIn: '2–3 days',
    name: 'Wooden shield memento',
    category: 'mementos',
    image: shield,
    blurb: 'A wooden shield with a raised gold centre plate, star and laurels.',
    sample: 'SPECIAL RECOGNITION · Annual Day 2026',
    goodFor: ['Annual day', 'Chief guests', 'Recognition'],
  },
  {
    id: 'framed-manpatra',
    price: 350,
    unit: 'piece',
    size: 'A4 / A3',
    material: 'Printed sheet, gold frame',
    readyIn: '1–2 days',
    name: 'Framed manpatra',
    category: 'manpatra',
    image: manpatra,
    blurb: 'A Marathi felicitation certificate with a decorative border, in a gold frame.',
    sample: 'मानपत्र, with the honoree’s name and your message in Marathi',
    goodFor: ['Felicitation', 'Satkar', 'Retirement'],
  },
]

export const CUSTOM_CARD = {
  title: 'Have your own design?',
  text: 'Send us a photo, sketch or logo on WhatsApp and we will make it.',
  cta: 'Share your idea',
  message: 'Hi Kalangan Trophies, I have my own design idea for an award. Can I share it here?',
}

export const PRICE_NOTE =
  'Indicative starting prices. The final price depends on size, quantity and engraving; ready times are for usual orders.'

export const formatPrice = (n) => `₹${n.toLocaleString('en-IN')}`

export const CATEGORY_LABEL = Object.fromEntries(PRODUCT_TABS.map((t) => [t.id, t.label]))

// WhatsApp messages
export const askMessage = (product, qty) =>
  `Hi Kalangan Trophies, I would like a quote for ${qty} × ${product.name}.`

export const shortlistMessage = (items) =>
  ['Hi Kalangan Trophies, I would like a quote for these:', ...items.map(({ product, qty }) =>
    `• ${qty ? `${qty} × ` : ''}${product.name}`,
  )].join('\n')
