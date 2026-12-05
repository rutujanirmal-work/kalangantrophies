// Process section (Version 2): how an award is made, in 4 steps.
// TODO (confirm with client): whether they share a design/layout before engraving, and
// whether they deliver (and where) or it is shop pickup only. Wording below stays safe.
import design from '../../../assets/landing-v2/process/design.webp'
import engraveBefore from '../../../assets/landing-v2/process/engrave-before.webp'
import engraveAfter from '../../../assets/landing-v2/process/engrave-after.webp'
import finish from '../../../assets/landing-v2/process/finish.webp'

export const V2_PROCESS_HEADING = {
  eyebrow: 'How it’s made',
  title: 'From your message',
  highlight: 'to their hands.',
}

export const V2_PROCESS_STEPS = [
  {
    id: 'tell',
    label: 'Tell us',
    title: 'Tell us what you need',
    text: 'Message us on WhatsApp, call, or walk into our Nigdi shop. Share the occasion, the quantity, the names and your date.',
    points: ['WhatsApp, call or visit', 'Names in English or Marathi', 'Bulk orders welcome'],
  },
  {
    id: 'design',
    label: 'Design',
    title: 'We lay it out',
    text: 'Your names, titles and logo are set to fit the piece, in the lettering you choose.',
    points: ['Text sized to the plate', 'Your logo placed neatly', 'Lettering of your choice'],
    image: design,
    alt: 'An award plate layout on paper next to a brass sample plate',
    // Little notes that pop up on the photo (positions in % of the photo)
    notes: [
      { text: 'Sized to a 120 × 40 mm plate', left: '52%', top: '10%' },
      { text: 'Classic serif lettering', left: '4%', top: '58%' },
      { text: 'Your names & event', left: '50%', top: '84%' },
    ],
  },
  {
    id: 'engrave',
    label: 'Engrave',
    title: 'We engrave every letter',
    text: 'Every name, letter and logo is engraved crisp, clean and permanent. Drag the line to see the plate before and after.',
    points: ['Crisp, deep lettering', 'Logos and emblems too', 'Made to last'],
    before: engraveBefore,
    after: engraveAfter,
    alt: 'A brass plate on a trophy base, engraved with “WINNER, Pune Chess Open 2026”',
  },
  {
    id: 'finish',
    label: 'Finish',
    title: 'Finished and ready for you',
    text: 'Each piece is polished, checked and packed. Pick it up from our Nigdi shop, or ask us about delivery.',
    points: [],
    image: finish,
    alt: 'Gloved hands polishing a gold Champions cup',
    checklist: ['Polished', 'Checked letter by letter', 'Packed with care'],
  },
]

// The sample conversation in step 1 (an illustration, not a real chat)
export const SAMPLE_CHAT = [
  { from: 'you', text: 'Hi! We need 30 medals and 3 trophies for our chess open 🏆' },
  { from: 'shop', text: 'Happy to help! Please share the event name, the date and the winners’ names.' },
  { from: 'you', text: 'Pune Chess Open 2026, on 14th Feb. Names in Marathi please.' },
  { from: 'shop', text: 'Perfect, we will set the layout and share your quote ✨' },
]
