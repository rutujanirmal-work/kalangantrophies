// Version 3 hero: the "turntable". The trophy photos move around an invisible circle, like plates
// on a turning table: each comes in from the left, spins a full turn at the front, then circles
// away to the back. Text stays short on purpose.
import cup from '../../../assets/landing-v3/turntable/cup.webp'
import star from '../../../assets/landing-v3/turntable/star.webp'
import medal from '../../../assets/landing-v3/turntable/medal.webp'
import figure from '../../../assets/landing-v3/turntable/figure.webp'

export const V3_HERO = {
  eyebrow: 'New Kalangan Trophies · Nigdi, Pune',
  title: 'Trophies, medals & mementos,',
  highlight: 'engraved with their name.',
  cta: 'Get a quote on WhatsApp',
  scrollHint: 'Scroll to turn',
}

export const V3_TURNTABLE = [
  { id: 'cup', name: 'Winners Cup', detail: 'Metal cup · marble base', image: cup, alt: 'Gold trophy cup on a marble base, plate engraved Winners, City Football Cup 2026' },
  { id: 'star', name: 'Star Performer', detail: 'Gold star · marble base', image: star, alt: 'Gold star trophy on a marble base, plate engraved Star Performer 2026' },
  { id: 'medal', name: 'Winner Medal', detail: 'Metal medal · ribbon', image: medal, alt: 'Gold 1st place medal engraved State Chess Open 2026, on a gold and white ribbon' },
  { id: 'figure', name: 'Figure Trophy', detail: 'Gold figure · wooden base', image: figure, alt: 'Gold figure holding a laurel wreath on a wooden base, plate engraved Mentor of the Year' },
]
