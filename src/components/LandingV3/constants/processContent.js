// Version 3, section 5: how an award is made, told by one brass plate that changes as you scroll:
// your message arrives, the layout is drawn, the letters are engraved, the plate is polished.
// Wording is the safe Version 2 wording.
// TODO (confirm with client): whether they share a design/layout before engraving, and
// whether they deliver (and where) or it is shop pickup only.

export const V3_PROCESS_HEAD = {
  eyebrow: 'How it’s made',
  title: 'From your message',
  highlight: 'to their hands.',
  cta: 'Start on WhatsApp',
  ctaMessage: 'Hi Kalangan Trophies, I would like to order awards. Here are the details:',
  stamp: 'Ready',
  stampSub: 'Nigdi · Pune',
}

export const V3_PROCESS_STEPS = [
  {
    id: 'tell',
    label: 'Tell us',
    title: 'Tell us what you need',
    text: 'Message us on WhatsApp, call, or walk into our Nigdi shop. Share the occasion, the quantity, the names and your date.',
    points: ['WhatsApp, call or visit', 'Names in English or मराठी', 'Bulk orders welcome'],
  },
  {
    id: 'design',
    label: 'Design',
    title: 'We lay it out',
    text: 'Your names, titles and logo are set to fit the piece, in the lettering you choose.',
    points: ['Text sized to the plate', 'Your logo placed neatly', 'Lettering of your choice'],
  },
  {
    id: 'engrave',
    label: 'Engrave',
    title: 'We engrave every letter',
    text: 'Every name, letter and logo is engraved crisp, clean and permanent.',
    points: ['Crisp, deep lettering', 'Logos and emblems too', 'Made to last'],
  },
  {
    id: 'finish',
    label: 'Finish',
    title: 'Finished and ready for you',
    text: 'Each piece is polished, checked and packed. Pick it up from our Nigdi shop, or ask us about delivery.',
    points: ['Polished', 'Checked letter by letter', 'Packed with care'],
  },
]

// The sample plate (an illustration). The name is the one typed in the engraving studio
// (section 2); `name` is used if that box is empty.
export const V3_PLATE = {
  top: 'Winner',
  topMr: 'विजेता',
  name: 'Your name here',
  bottom: 'Pune Chess Open · 2026',
  // The caliper reading in the design step (sample plate width, in mm)
  width: 120,
  // Drawing notes shown while the layout is drawn
  notes: ['Sized to the plate', 'Serif lettering', 'English + मराठी'],
  laser: 'Engraving',
}

// The sample chat in step 1 (an illustration, not a real chat)
export const V3_PROCESS_CHAT = [
  { from: 'you', text: 'Hi! We need 30 medals and 3 trophies for our chess open 🏆' },
  { from: 'shop', text: 'Happy to help! Please share the event name, the date and the winners’ names.' },
]
