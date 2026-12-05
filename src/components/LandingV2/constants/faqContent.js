// "FAQ + Visit" section (Version 2). Answers use only confirmed facts (same as Version 1),
// plus Marathi lettering and seeing samples at the shop, which the site already states.
// TODO: confirm with the client: delivery areas, typical turnaround time, design preview.
import { SITE_INFO } from '../../common/constants/siteInfo'

export const V2_FAQ_HEADING = {
  eyebrow: 'Good to know',
  title: 'Ask us',
  highlight: 'anything.',
  placeholder: 'Search: logo, Marathi, bulk…',
  empty: 'No answer for that yet. Ask us directly and we’ll reply on WhatsApp.',
  askCta: 'Ask this on WhatsApp',
}

export const FAQ_GROUPS = [
  { id: 'all', label: 'All' },
  { id: 'order', label: 'Ordering' },
  { id: 'engrave', label: 'Engraving' },
  { id: 'products', label: 'Products' },
]

export const V2_FAQS = [
  {
    group: 'engrave',
    q: 'Can you engrave our company logo?',
    a: 'Yes. Send your logo on WhatsApp and we laser-engrave it on your awards along with the names and text you need.',
  },
  {
    group: 'engrave',
    q: 'Can the text be in Marathi?',
    a: 'Yes. We engrave in English or Marathi lettering, so names, titles and messages can be written the way you want them.',
  },
  {
    group: 'order',
    q: 'Do you take bulk orders for events?',
    a: 'Yes. We make trophies, medals and mementos in bulk for companies, schools, clubs and tournaments. Share the quantity and your event date and we will suggest the right options.',
  },
  {
    group: 'order',
    q: 'How do I place an order?',
    a: 'Message us on WhatsApp, give us a call, or visit the shop in Nigdi. Tell us the occasion, quantity and date, and we take it from there.',
  },
  {
    group: 'order',
    q: 'How much does a trophy cost?',
    a: 'It depends on the piece, size, quantity and engraving. The product cards above show starting prices; send us your list for an exact quote.',
  },
  {
    group: 'order',
    q: 'Do you deliver?',
    a: 'Delivery is available, and you can also collect your order from our Nigdi shop. Ask us about delivery to your area when you order.',
  },
  {
    group: 'products',
    q: 'Do you make manpatra?',
    a: 'Yes. We make frame, wooden, book-style (pustak) and wall-piece manpatra for felicitation and satkar ceremonies.',
  },
  {
    group: 'products',
    q: 'What materials do you work with?',
    a: 'Acrylic, metal, wood, fibre, glass and LED awards, plus medals, metal badges and printed winner sashes.',
  },
  {
    group: 'products',
    q: 'Can I see samples before ordering?',
    a: 'Yes. Visit our Nigdi shop to see samples, compare finishes and plan your order in person.',
  },
]

export const askMessage = (question) => `Hi Kalangan Trophies, I have a question: ${question}`

export const V2_VISIT = {
  eyebrow: 'Visit us',
  title: 'Come see the collection.',
  hoursLabel: 'This week',
  hoursHint: 'Tap a day to see its hours',
  directions: 'Get directions',
  call: 'Call the shop',
}

const { lat, lng } = SITE_INFO.geo
export const V2_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`

// The hours chart runs from 8 AM to 9 PM
export const CHART_START = 8 * 60
export const CHART_END = 21 * 60
export const WEEK = [
  { day: 1, short: 'Mon', name: 'Monday' },
  { day: 2, short: 'Tue', name: 'Tuesday' },
  { day: 3, short: 'Wed', name: 'Wednesday' },
  { day: 4, short: 'Thu', name: 'Thursday' },
  { day: 5, short: 'Fri', name: 'Friday' },
  { day: 6, short: 'Sat', name: 'Saturday' },
  { day: 0, short: 'Sun', name: 'Sunday' },
]
