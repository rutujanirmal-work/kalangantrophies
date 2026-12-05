// Version 3, section 6: five review cards start as a stack in the middle. On scroll they are dealt
// out one by one: the 1st card to place 1, the 2nd to place 2, the 3rd to place 4, the 4th to
// place 5; the last card stays in the middle (place 3). In the end the five stand in one line.
// The reviews, highlights and "People mention" counts are the real ones used in Versions 1 and 2.
// Quotes are exact words from each review (only shortened, "…" marks a cut). Never edit wording.
import { V2_REVIEWS } from '../../LandingV2/constants/reviewsContent'

export { splitQuote, initials } from '../../LandingV2/constants/reviewsContent'
export { REVIEW_MENTIONS } from '../../LandingV1/constants/testimonialsContent'

// Stack order, top card first. The last one stays in the middle.
const PICKED = ['Vijay Mahajan', 'YC Samiti', 'Gorakh Gaikwad', 'Hemant Badale', 'Rahul Nirkhe']
export const V3_REVIEWS = PICKED.map((n) => V2_REVIEWS.find((r) => r.name === n)).filter(Boolean)

// Where each card ends up in the line (0 = first place … 4 = fifth place)
export const V3_REVIEW_PLACES = [0, 1, 3, 4, 2]

export const V3_REVIEWS_HEAD = {
  eyebrow: 'Reviews',
  title: 'Don’t take our word.',
  highlight: 'Take theirs.',
  source: 'Google review',
  readAll: 'Read all reviews on Google',
  mentions: 'People mention',
  hint: 'Scroll to deal the cards',
}
