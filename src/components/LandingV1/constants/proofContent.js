import { SITE_INFO } from '../../common/constants/siteInfo'
import { ALL_CATEGORIES } from '../../common/constants/productCategories'

// Trust stats under the hero. Only confirmed facts.
// TODO: add "25+ years" / "9,000+ trophies" once the client confirms them.
export const PROOF_STATS = [
  { type: 'count', to: SITE_INFO.google.rating, decimals: 1, star: true, label: 'Google rating' },
  { type: 'count', to: SITE_INFO.google.reviews, label: 'Google reviews' },
  { type: 'count', to: ALL_CATEGORIES.length, suffix: '+', label: 'Product categories' },
  { type: 'count', to: Object.keys(SITE_INFO.hoursByDay).length, label: 'Days a week open' },
]

export const PROOF_ARIA_LABEL = 'Why customers trust us'
