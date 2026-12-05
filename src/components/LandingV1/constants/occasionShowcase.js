import { OCCASIONS } from '../../common/constants/occasions'
import { ALL_CATEGORIES } from '../../common/constants/productCategories'
import corporate from '../../../assets/occasions/occasion-corporate.webp'
import sports from '../../../assets/occasions/occasion-sports.webp'
import schools from '../../../assets/occasions/occasion-schools.webp'
import felicitation from '../../../assets/occasions/occasion-felicitation.webp'
import pageants from '../../../assets/occasions/occasion-pageants.webp'

// "Shop by occasion" section on the homepage.
// Demo photos: replace the files in src/assets/occasions/ with real photos (same names).

export const OCCASION_HEADING = {
  label: 'For every occasion',
  title: 'Made for the moments that',
  highlight: 'matter.',
  intro: 'Tell us what you are celebrating. We will suggest the right award, engrave it and have it ready for the big day.',
  picksLabel: 'Popular picks',
  explore: 'Explore',
}

// position: which part of the portrait photo stays visible in a narrow panel
const DETAILS = {
  'corporate-awards': {
    image: corporate,
    position: '50% 45%',
    description:
      'Crystal and acrylic awards engraved with your logo, for annual award nights, long-service milestones and team recognition.',
    picks: ['acrylic-trophies', 'glass-mementos', 'wooden-trophies'],
  },
  'sports-tournaments': {
    image: sports,
    position: '50% 40%',
    description:
      "Championship cups, trophies and medal sets for tournaments of every size, with the winner's name on the plate.",
    picks: ['metal-trophies', 'medals', 'fibre-trophies'],
  },
  'schools-colleges': {
    image: schools,
    position: '40% 50%',
    description: 'Trophies, medals and badges for annual days, sports days and prize distributions.',
    picks: ['medals', 'metal-trophies', 'badges'],
  },
  felicitation: {
    image: felicitation,
    position: '50% 35%',
    description:
      'Framed and wooden manpatra and elegant mementos to honour guests, teachers and community leaders with dignity.',
    picks: ['frame-manpatra', 'wooden-manpatra', 'table-top-mementos'],
  },
  'pageants-competitions': {
    image: pageants,
    position: '50% 50%',
    description: 'Custom-printed winner sashes and special trophies for pageants, talent shows and competitions.',
    picks: ['winner-sashes', 'special-trophies', 'led-trophies'],
  },
}

const categoryBySlug = Object.fromEntries(ALL_CATEGORIES.map((c) => [c.slug, c]))

export const OCCASION_PANELS = OCCASIONS.map((occasion) => {
  const details = DETAILS[occasion.slug]
  return { ...occasion, ...details, picks: details.picks.map((slug) => categoryBySlug[slug]) }
})
