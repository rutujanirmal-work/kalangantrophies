// Version 3, section 2: "cast in gold". A name made of solid 3D gold letters stands on a marble slab.
// Type a name and each new letter drops in; delete one and it flies away; tap a letter to make it jump.
// Example names are made up, only to show the idea.

export const V3_CAST = {
  eyebrow: 'Engraving studio',
  title: 'Your name,',
  highlight: 'cast in gold.',
  intro: 'Every award we make carries a name. Type one below and watch it land, letter by letter.',
  label: 'Name to engrave',
  placeholder: 'Type a name',
  hint: 'Tap a letter to make it jump',
  examplesLabel: 'Try',
  examples: ['Rahul Patil', 'Team Nigdi', 'Champions'],
  cta: 'Engrave this name on an award',
  loading: 'Melting the gold…',
  max: 16,
}

export const START_NAME = 'Rahul Patil'

export const castMessage = (name) =>
  `Hi Kalangan Trophies, I would like an award engraved with the name: ${name.trim() || '-'}`
