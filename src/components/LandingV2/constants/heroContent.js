import { SITE_INFO } from '../../common/constants/siteInfo'
import cup from '../../../assets/landing-v2/hero-cup.webp'
import star from '../../../assets/landing-v2/hero-star.webp'
import medal from '../../../assets/landing-v2/hero-medal.webp'
import figure from '../../../assets/landing-v2/hero-figure.webp'

// Version 2 hero. The changing word in the headline and the product on the stage
// move together: each slide pairs a word with a matching award.
export const V2_HERO = {
  badge: `${SITE_INFO.google.rating} on Google · ${SITE_INFO.google.reviews} reviews`,
  before: 'Awards your',
  after: 'will never forget.',
  text: 'Trophies, medals, mementos and manpatra, designed and engraved in our Nigdi workshop for schools, companies, clubs and communities across Pune.',
  primaryCta: 'Get a quote',
  secondaryCta: 'Explore products',
  facts: ['Custom engraving', 'Bulk orders welcome', 'Nigdi, Pune'],
}

export const V2_HERO_SLIDES = [
  { word: 'champions', image: cup, label: 'Metal cup', detail: 'City Football Cup 2026' },
  { word: 'stars', image: star, label: 'Star trophy', detail: 'Star Performer 2026' },
  { word: 'toppers', image: medal, label: 'Gold medal', detail: 'State Chess Open 2026' },
  { word: 'mentors', image: figure, label: 'Figure trophy', detail: 'Mentor of the Year' },
]

export const V2_HERO_INTERVAL = 3600 // ms per slide
