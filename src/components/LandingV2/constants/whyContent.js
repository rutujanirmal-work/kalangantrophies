// "Why Kalangan" section (Version 2). Only confirmed facts: custom engraving, English/Marathi
// lettering, bulk orders, the Nigdi workshop and the Google rating. No delivery or turnaround claims.
import trophy from '../../../assets/landing-v2/products/cup.webp'

export const V2_WHY = {
  eyebrow: 'Why Kalangan',
  title: 'Every award we make carries someone’s name.',
  text: 'That is why we treat each piece as personal: the words, the lettering and the finish are set for the person who will hold it.',
}

// The trophy photo beside the reasons
export const WHY_EXPLORE = {
  image: trophy,
  alt: 'Gold cup trophy on a white marble base with an engraved brass plate reading Champions, Inter-School Cricket 2026',
}

export const WHY_POINTS = [
  {
    id: 'engrave',
    part: 'The plate',
    title: 'Your words, engraved',
    text: 'Names, titles, dates and logos on every piece, in English or Marathi lettering, laid out the way you want it.',
    samples: [
      { lang: 'en', label: 'English', text: 'Champions · Inter-School Cricket 2026' },
      { lang: 'mr', label: 'मराठी', text: 'विजेते · आंतरशालेय क्रिकेट २०२६' },
    ],
  },
  {
    id: 'bulk',
    part: 'The finish',
    title: 'One piece or a full set',
    text: 'Bulk orders welcome for schools, tournaments and company events, with every piece engraved to match.',
  },
  {
    id: 'workshop',
    part: 'The details',
    title: 'See it in our Nigdi workshop',
    text: 'Come in to see samples, compare finishes and plan your order in person.',
    cta: 'Get directions',
  },
  {
    id: 'rating',
    part: 'The whole piece',
    title: 'Trusted across Pune',
    text: 'What customers mention most in their reviews:',
    mentions: ['Wooden trophies', 'Helpful team', 'Craftsmanship', 'Reasonable rates'],
  },
]
