// Occasions section (Version 2). Each occasion has a slider ("how many people?") that builds a
// suggested award kit. Kit items with an `id` are products from productsContent.js, so they can
// go into the shared shortlist and show a price estimate. Kit rules are simple suggestions, not
// fixed packages. TODO (confirm with client): which kits they usually recommend.
import corporate from '../../../assets/landing-v2/occasions/corporate.webp'
import schools from '../../../assets/landing-v2/occasions/schools.webp'
import sports from '../../../assets/landing-v2/occasions/sports.webp'
import felicitation from '../../../assets/landing-v2/occasions/felicitation.webp'
import pageants from '../../../assets/landing-v2/occasions/pageants.webp'

export const V2_OCCASIONS_HEADING = {
  eyebrow: 'Occasions',
  title: 'Tell us the occasion.',
  highlight: 'We’ll plan the awards.',
  text: 'Pick your event, slide to how many people you are awarding, and get a ready award kit. Add it to your shortlist or ask us about it on WhatsApp.',
}

const atLeast = (n) => Math.max(0, n)

export const V2_OCCASIONS = [
  {
    id: 'corporate',
    label: 'Corporate',
    title: 'Corporate awards',
    text: 'Employee of the year, long service, sales targets and team wins, finished to match your brand.',
    image: corporate,
    alt: 'Hands handing over an Employee of the Year award',
    slider: { label: 'People you are awarding', min: 2, max: 100, start: 12, unit: 'people' },
    kit: (n) => {
      const top = Math.max(1, Math.round(n * 0.15))
      return [
        { id: 'acrylic-flame', qty: top, note: 'for top performers' },
        { id: 'glass-memento', qty: atLeast(n - top), note: 'for the rest of the team' },
      ]
    },
  },
  {
    id: 'schools',
    label: 'Schools',
    title: 'Schools & colleges',
    text: 'Sports day, annual day, toppers and competitions: medals for every winner and trophies for the best.',
    image: schools,
    alt: 'A student holding up a gold medal for Annual Sports Day',
    slider: { label: 'Event winners to award', min: 10, max: 300, start: 60, unit: 'winners' },
    kit: (n) => [
      { id: 'metal-cup', qty: 3, note: 'for the overall toppers' },
      { id: 'medal-set', qty: n, note: 'medals for event winners' },
    ],
  },
  {
    id: 'sports',
    label: 'Sports',
    title: 'Sports tournaments',
    text: 'Cricket, football, chess, kabaddi and more: cups for the teams and medals for every player.',
    image: sports,
    alt: 'Hands lifting a Champions cup in a stadium',
    slider: { label: 'Players in the final', min: 4, max: 40, start: 22, unit: 'players' },
    kit: (n) => [
      { id: 'metal-cup', qty: 2, note: 'winner and runner-up' },
      { id: 'winner-medal', qty: n, note: 'for every finalist' },
      { id: 'wooden-star', qty: 1, note: 'player of the tournament' },
    ],
  },
  {
    id: 'felicitation',
    label: 'Felicitation',
    title: 'Felicitation & satkar',
    text: 'Retirements, guests of honour and community events, with manpatra written in Marathi.',
    image: felicitation,
    alt: 'A framed Marathi manpatra being presented',
    slider: { label: 'People being honoured', min: 1, max: 30, start: 4, unit: 'people' },
    kit: (n) => [
      { id: 'framed-manpatra', qty: n, note: 'with their name and message' },
      { id: 'wooden-shield', qty: n, note: 'as a keepsake' },
    ],
  },
  {
    id: 'pageants',
    label: 'Pageants',
    title: 'Pageants & competitions',
    text: 'Beauty pageants, dance and talent shows: sashes and trophies for the winners, medals for everyone.',
    image: pageants,
    alt: 'A Winner sash and crown being presented',
    slider: { label: 'Contestants', min: 5, max: 60, start: 20, unit: 'contestants' },
    kit: (n) => [
      { name: 'Winner sash', qty: 3, note: 'winner and two runners-up' },
      { id: 'acrylic-flame', qty: 3, note: 'for the top three' },
      { id: 'winner-medal', qty: atLeast(n - 3), note: 'for every other contestant' },
    ],
  },
]

export const kitMessage = (occasion, n, lines) =>
  [
    `Hi Kalangan Trophies, we are planning ${occasion.title.toLowerCase()} for ${n} ${occasion.slider.unit}. Could you quote this kit?`,
    ...lines.map((l) => `• ${l.qty} × ${l.name} (${l.note})`),
  ].join('\n')
