// "Why Kalangan" section (Version 2). Only confirmed facts: custom engraving, English/Marathi
// lettering, bulk orders, the Nigdi workshop and the Google rating. No delivery or turnaround claims.
import cup from '../../../assets/landing-v2/hero-cup.webp'
import medal from '../../../assets/landing-v2/hero-medal.webp'
import trophy from '../../../assets/landing-v2/products/cup.webp'

export const V2_WHY = {
  eyebrow: 'Why Kalangan',
  // Headline with small photo "pills" that open up inside the sentence
  title: [
    { text: 'Every award' },
    { image: cup, alt: 'Gold cup' },
    { text: 'we make carries' },
    { image: medal, alt: 'Gold medal' },
    { text: 'someone’s name.' },
  ],
  text: 'That is why we treat each piece as personal: the words, the lettering and the finish are set for the person who will hold it.',
}

// "Look closer": a big trophy photo you can explore. Each point zooms the camera into one part
// of the trophy (x/y = where on the photo, in %; zoom = how close) and tells one reason.
export const WHY_EXPLORE = {
  hint: 'Tap a point to look closer',
  image: trophy,
  alt: 'Gold cup trophy on a white marble base with an engraved brass plate reading Champions, Inter-School Cricket 2026',
}

export const WHY_POINTS = [
  {
    id: 'engrave',
    part: 'The plate',
    title: 'Your words, engraved',
    text: 'Names, titles, dates and logos on every piece, in English or Marathi lettering, laid out the way you want it.',
    x: 45,
    y: 82,
    zoom: 2.4,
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
    x: 52,
    y: 30,
    zoom: 1.9,
  },
  {
    id: 'workshop',
    part: 'The details',
    title: 'See it in our Nigdi workshop',
    text: 'Come in to see samples, compare finishes and plan your order in person.',
    cta: 'Get directions',
    x: 80,
    y: 27,
    zoom: 2.6,
  },
  {
    id: 'rating',
    part: 'The whole piece',
    title: 'Trusted across Pune',
    text: 'What customers mention most in their reviews:',
    mentions: ['Wooden trophies', 'Helpful team', 'Craftsmanship', 'Reasonable rates'],
    x: 50,
    y: 50,
    zoom: 1,
  },
]
