// "Reviews" section (Version 2). REAL Google reviews of the shop, same as Version 1.
// Quotes are the exact words of each review (only shortened, "…" marks a cut). Never edit wording.
// `marks` are exact phrases from the quote that get highlighted for a topic.
// Topics are our own grouping of what the reviews say, not Google's labels.
import { TESTIMONIALS } from '../../LandingV1/constants/testimonialsContent'

export const V2_REVIEWS_HEADING = {
  eyebrow: 'Reviews',
  title: 'Don’t take our word.',
  highlight: 'Take theirs.',
  hint: 'Pick what matters to you:',
  readAll: 'Read all reviews on Google',
}

export const REVIEW_TOPICS = [
  { id: 'all', label: 'All' },
  { id: 'engraving', label: 'Engraving' },
  { id: 'quality', label: 'Quality' },
  { id: 'speed', label: 'On time' },
  { id: 'team', label: 'Helpful team' },
  { id: 'design', label: 'Design' },
]

// Phrases to highlight in each review, by reviewer name
const MARKS = {
  'Rahul Nirkhe': [
    ['ready in just one day', 'speed'],
    ['quality and finishing were excellent', 'quality'],
  ],
  'YC Samiti': [['engraved details on the trophies were stunning', 'engraving']],
  'Gorakh Gaikwad': [
    ['premium quality', 'quality'],
    ['details in the engraving were stunning', 'engraving'],
  ],
  'Nitesh Gavasane': [
    ['impressive finishing', 'quality'],
    ['elegant designs', 'design'],
    ['customization and engraving work is particularly outstanding', 'engraving'],
  ],
  'Kishor Jagtap': [['modern design of the trophies', 'design']],
  'Nilesh Talari': [['at the very last moment', 'speed']],
  'Sumit Dhanade': [['craftsmanship was top-notch', 'quality']],
  'Hemant Badale': [
    ['the quality is outstanding', 'quality'],
    ['wonderful service', 'team'],
  ],
  'Balasaheb Labade': [['delivery was super fast', 'speed']],
  'Ashish Varma': [
    ['craftsmanship is top-notch', 'quality'],
    ['team was super helpful', 'team'],
    ['guiding my design choices', 'design'],
  ],
  'Ajinkya Swami': [['very cooperative and helpful', 'team']],
  'Khandala Sanjay': [['highly professional, responsive, and supportive', 'team']],
  'Vijay Mahajan': [['engraving was perfect', 'engraving']],
  'Jose Kochukunju': [['delivery in time', 'speed']],
}

export const V2_REVIEWS = TESTIMONIALS.map((t) => {
  const marks = (MARKS[t.name] ?? []).map(([text, topic]) => ({ text, topic }))
  return { ...t, marks, topics: [...new Set(marks.map((m) => m.topic))] }
})

// Splits a quote into plain text and highlighted phrases: [{ text, topic? }]
export function splitQuote(quote, marks) {
  const found = marks
    .map((m) => ({ ...m, at: quote.indexOf(m.text) }))
    .filter((m) => m.at >= 0)
    .sort((a, b) => a.at - b.at)
  const parts = []
  let i = 0
  for (const m of found) {
    if (m.at > i) parts.push({ text: quote.slice(i, m.at) })
    parts.push({ text: m.text, topic: m.topic })
    i = m.at + m.text.length
  }
  if (i < quote.length) parts.push({ text: quote.slice(i) })
  return parts
}

export const initials = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
