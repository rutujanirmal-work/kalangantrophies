// "Try your engraving" section: the visitor types and sees it on a plate (drawn in code).

export const ENGRAVING_HEADING = {
  label: 'Try your engraving',
  title: 'See your words',
  highlight: 'in brass.',
  intro: 'Type a title, a name and a line of your own. Pick a lettering style and a plate, then send it to us for a quote.',
  note: 'Preview only. We finalise the layout, size and lettering with you before engraving.',
  cta: 'Get this quoted on WhatsApp',
  presetsLabel: 'Try an example',
}

export const ENGRAVING_FIELDS = [
  { key: 'title', label: 'Award title', placeholder: 'Excellence Award', maxLength: 28 },
  { key: 'name', label: 'Name', placeholder: 'Rahul Patil', maxLength: 30 },
  { key: 'line', label: 'Occasion & year', placeholder: 'Best Employee · 2026', maxLength: 36 },
]

// Lettering styles. `className` is applied to the engraved text.
export const ENGRAVING_STYLES = [
  { key: 'classic', label: 'Classic', className: 'font-display' },
  { key: 'modern', label: 'Modern', className: 'font-sans tracking-[0.12em]' },
  { key: 'marathi', label: 'मराठी', lang: 'mr', className: 'font-marathi' },
]

// Plate finishes. `plate` = metal surface, `ink` = colour of the engraved letters.
export const ENGRAVING_PLATES = [
  {
    key: 'brass',
    label: 'Brass',
    swatch: 'bg-gold-metal',
    plate: 'linear-gradient(135deg, #f3dc95 0%, #d4ae55 30%, #b88d34 55%, #e8c978 80%, #a57b28 100%)',
    ink: '#3b2a0b',
    highlight: 'rgb(255 245 210 / 0.55)',
  },
  {
    key: 'silver',
    label: 'Silver',
    swatch: 'bg-linear-to-br from-zinc-100 via-zinc-400 to-zinc-600',
    plate: 'linear-gradient(135deg, #f4f4f5 0%, #c4c4c9 30%, #9b9ba3 55%, #e4e4e7 80%, #8a8a93 100%)',
    ink: '#26262b',
    highlight: 'rgb(255 255 255 / 0.6)',
  },
  {
    key: 'black',
    label: 'Black & gold',
    swatch: 'bg-noir-800 ring-1 ring-gold-500',
    plate: 'linear-gradient(135deg, #2a2a30 0%, #141418 45%, #0b0b0d 70%, #232328 100%)',
    ink: '#e6c77a',
    highlight: 'rgb(0 0 0 / 0.7)',
  },
]

// Quick examples (fictional names) so visitors see what's possible
export const ENGRAVING_PRESETS = [
  {
    key: 'corporate',
    label: 'Corporate',
    values: { title: 'Excellence Award', name: 'Rahul Patil', line: 'Best Employee · 2026' },
    style: 'classic',
    plate: 'brass',
  },
  {
    key: 'sports',
    label: 'Sports',
    values: { title: 'Champions', name: 'Nigdi Strikers', line: 'Inter-College Cricket 2026' },
    style: 'modern',
    plate: 'silver',
  },
  {
    key: 'satkar',
    label: 'सत्कार',
    values: { title: 'सन्मानचिन्ह', name: 'श्री. सुनील देशमुख', line: 'समाजसेवा गौरव २०२६' },
    style: 'marathi',
    plate: 'black',
  },
]

export const ENGRAVING_DEFAULT = ENGRAVING_PRESETS[0]

export const engravingQuoteMessage = (values, style, plate) =>
  [
    'Hi Kalangan Trophies, I would like a quote for an engraved award:',
    `Title: ${values.title || '-'}`,
    `Name: ${values.name || '-'}`,
    `Line: ${values.line || '-'}`,
    `Lettering: ${style.key === 'marathi' ? 'Marathi' : style.label}`,
    `Plate: ${plate.label}`,
  ].join('\n')
