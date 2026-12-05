import { SITE_INFO } from '../../common/constants/siteInfo'

// "FAQ + Visit us" section on the homepage. Answers use only confirmed facts.
// TODO: confirm with the client: delivery areas, typical turnaround time, design preview.

export const FAQ_HEADING = {
  label: 'Good to know',
  title: 'Questions,',
  highlight: 'answered.',
  more: 'Still have a question?',
  moreCta: 'Ask us on WhatsApp',
}

export const FAQS = [
  {
    q: 'Can you engrave our company logo?',
    a: 'Yes. Send your logo on WhatsApp and we laser-engrave it on your awards along with the names and text you need.',
  },
  {
    q: 'Do you take bulk orders for events?',
    a: 'Yes. We make trophies, medals and mementos in bulk for companies, schools, clubs and tournaments. Share the quantity and your event date and we will suggest the right options.',
  },
  {
    q: 'Do you make manpatra?',
    a: 'Yes. We make frame, wooden, book-style (pustak) and wall-piece manpatra for felicitation and satkar ceremonies.',
  },
  {
    q: 'What materials do you work with?',
    a: 'Acrylic, metal, wood, fibre, glass and LED awards, plus medals, metal badges and printed winner sashes.',
  },
  {
    q: 'How do I place an order?',
    a: 'Message us on WhatsApp, give us a call, or visit the shop in Nigdi. Tell us the occasion, quantity and date, and we take it from there.',
  },
  {
    q: 'Do you deliver?',
    a: 'Delivery is available, and you can also collect your order from our Nigdi shop. Ask us about delivery to your area when you order.',
  },
]

export const VISIT_HEADING = {
  label: 'Visit us',
  title: 'Come see the collection.',
  directions: 'Get directions',
  hoursLabel: 'Opening hours',
}

const { lat, lng } = SITE_INFO.geo
export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed`
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`

export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
// Week shown Monday first
export const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0]
