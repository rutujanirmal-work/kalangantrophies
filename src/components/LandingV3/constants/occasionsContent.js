// Version 3, section 4: occasions as a stack of event tickets. Scrolling tears the top ticket off
// along its perforation; the stub of each ticket builds an award kit for "how many people?".
// Photos and kit rules are the Version 2 ones; prices come from the catalogue (section 3).
// TODO (confirm with client): which kits they usually recommend, and real prices (demo values).
import corporate from '../../../assets/landing-v3/occasions/corporate.webp'
import schools from '../../../assets/landing-v3/occasions/schools.webp'
import sports from '../../../assets/landing-v3/occasions/sports.webp'
import felicitation from '../../../assets/landing-v3/occasions/felicitation.webp'
import pageants from '../../../assets/landing-v3/occasions/pageants.webp'
import { V3_PAGES } from './catalogueContent'

export const V3_OCCASIONS_HEAD = {
  eyebrow: 'Occasions',
  title: 'What’s the occasion?',
  highlight: 'We’ll plan the awards.',
  admit: 'Admit one',
  ticket: 'Occasion',
  issuer: 'Kalangan Trophies · Nigdi, Pune',
  kit: 'Suggested kit',
  total: 'Estimate',
  onRequest: 'price on request',
  cta: 'Book this kit',
  hint: 'Scroll to tear the next ticket',
  note: 'Estimate from starting prices.',
}

const atLeast = (n) => Math.max(0, n)

// `id` = a product from the catalogue (name + price come from there)
export const V3_OCCASIONS = [
  {
    id: 'corporate',
    label: 'Corporate',
    title: 'Corporate awards',
    text: 'Employee of the year, long service, sales targets and team wins, finished to match your brand.',
    image: corporate,
    alt: 'Hands handing over an Employee of the Year award',
    count: { label: 'People you are awarding', min: 2, max: 100, start: 12, unit: 'people' },
    kit: (n) => {
      const top = Math.max(1, Math.round(n * 0.15))
      return [
        { id: 'acrylic', qty: top, note: 'for top performers' },
        { id: 'memento', qty: atLeast(n - top), note: 'for the rest of the team' },
      ]
    },
  },
  {
    id: 'schools',
    label: 'Schools',
    title: 'Schools & colleges',
    text: 'Sports day, annual day, toppers and competitions: medals for every winner and trophies for the best.',
    image: schools,
    alt: 'A student holding up a gold medal for Annual Sports Day',
    count: { label: 'Event winners to award', min: 10, max: 300, start: 60, unit: 'winners' },
    kit: (n) => [
      { id: 'cup', qty: 3, note: 'for the overall toppers' },
      { id: 'medal-set', qty: n, note: 'medals for event winners' },
    ],
  },
  {
    id: 'sports',
    label: 'Sports',
    title: 'Sports tournaments',
    text: 'Cricket, football, chess, kabaddi and more: cups for the teams and medals for every player.',
    image: sports,
    alt: 'Hands lifting a Champions cup in a stadium',
    count: { label: 'Players in the final', min: 4, max: 40, start: 22, unit: 'players' },
    kit: (n) => [
      { id: 'cup', qty: 2, note: 'winner and runner-up' },
      { id: 'medal', qty: n, note: 'for every finalist' },
      { id: 'wooden', qty: 1, note: 'player of the tournament' },
    ],
  },
  {
    id: 'felicitation',
    label: 'Felicitation',
    title: 'Felicitation & satkar',
    text: 'Retirements, guests of honour and community events, with manpatra written in Marathi.',
    image: felicitation,
    alt: 'A framed Marathi manpatra being presented',
    count: { label: 'People being honoured', min: 1, max: 30, start: 4, unit: 'people' },
    kit: (n) => [
      { id: 'manpatra', qty: n, note: 'with their name and message' },
      { id: 'shield', qty: n, note: 'as a keepsake' },
    ],
  },
  {
    id: 'pageants',
    label: 'Pageants',
    title: 'Pageants & competitions',
    text: 'Beauty pageants, dance and talent shows: sashes and trophies for the winners, medals for everyone.',
    image: pageants,
    alt: 'A Winner sash and crown being presented',
    count: { label: 'Contestants', min: 5, max: 60, start: 20, unit: 'contestants' },
    kit: (n) => [
      { name: 'Winner sash', qty: 3, note: 'winner and two runners-up' },
      { id: 'acrylic', qty: 3, note: 'for the top three' },
      { id: 'medal', qty: atLeast(n - 3), note: 'for every other contestant' },
    ],
  },
]

// The kit for `n` people: lines with name and price filled in, plus a total of the priced lines
export function buildKit(occasion, n) {
  const lines = occasion
    .kit(n)
    .filter((l) => l.qty > 0)
    .map((l) => {
      const product = l.id ? V3_PAGES.find((p) => p.id === l.id) : null
      return { ...l, name: product ? product.name : l.name, price: product ? product.price : null }
    })
  const total = lines.reduce((sum, l) => sum + (l.price ? l.price * l.qty : 0), 0)
  return { lines, total }
}

export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`

export const kitMessage = (occasion, n, kit) =>
  [
    `Hi Kalangan Trophies, we are planning ${occasion.title.toLowerCase()} for ${n} ${occasion.count.unit}. Could you quote this kit?`,
    ...kit.lines.map((l) => `• ${l.qty} × ${l.name} (${l.note})`),
    `Estimate from your starting prices: ${rupees(kit.total)}`,
  ].join('\n')
