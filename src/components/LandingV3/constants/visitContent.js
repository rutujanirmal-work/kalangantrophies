// Version 3, section 7: visit the shop + questions.
// Visit: address, hours and ways to reach the shop on the left; an illustrated shop front on the
// right whose rolling shutter goes up as you scroll to show trophies in the window (when the shop
// is closed, the shutter stays part-way down).
// FAQ: questions on product tags hanging from a rail; tapping a tag flips it to the answer.
// Answers are the confirmed Version 2 ones.
// TODO (confirm with client): delivery areas, typical turnaround time, design preview.
import cup from '../../../assets/landing-v3/turntable/cup.webp'
import star from '../../../assets/landing-v3/turntable/star.webp'
import medal from '../../../assets/landing-v3/turntable/medal.webp'
import figure from '../../../assets/landing-v3/turntable/figure.webp'

import { V2_FAQS } from '../../LandingV2/constants/faqContent'

export { askMessage, V2_DIRECTIONS_URL as DIRECTIONS_URL } from '../../LandingV2/constants/faqContent'

// The four questions shown (exact Version 2 questions), in order
const ASKED = [
  'How do I place an order?',
  'Do you take bulk orders for events?',
  'Can the text be in Marathi?',
  'Do you deliver?',
]
export const V3_FAQS = ASKED.map((q) => V2_FAQS.find((f) => f.q === q)).filter(Boolean)

export const V3_VISIT = {
  eyebrow: 'Visit the shop',
  title: 'Come see it all',
  highlight: 'in person.',
  signSub: 'Trophies · Medals · Mementos',
  open: 'Open',
  closed: 'Closed',
  address: 'Find us',
  hours: 'Opening hours',
  today: 'Today',
  reach: 'Reach us',
  directions: 'Get directions',
  call: 'Call',
  whatsapp: 'WhatsApp',
}

// Trophies in the shop window (decorative)
export const V3_WINDOW = [star, cup, figure, medal]

export const V3_TAGS = {
  title: 'Questions?',
  highlight: 'Flip a tag.',
  flip: 'Tap to flip',
  back: 'Flip back',
  ask: 'Ask on WhatsApp',
}
