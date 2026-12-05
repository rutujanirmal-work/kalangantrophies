import { FaPenRuler, FaBolt, FaGem, FaGift } from 'react-icons/fa6'
// Demo photos: replace src/assets/landing-v1/story-*.webp with the client's real workshop photos (same names).
import design from '../../../assets/landing-v1/story-design.webp'
import engrave from '../../../assets/landing-v1/story-engrave.webp'
import finish from '../../../assets/landing-v1/story-finish.webp'
import deliver from '../../../assets/landing-v1/story-deliver.webp'

// "How it's made" section on the homepage.
export const STORY_HEADING = {
  label: "How it's made",
  title: 'From your idea',
  highlight: 'to the stage.',
  intro: 'Every award passes through our Nigdi workshop in four careful steps, so it looks right the moment it is handed over.',
}

// TODO: confirm with the client: design preview before making? packaging? delivery in Pune?
export const STORY_STEPS = [
  {
    key: 'design',
    title: 'Design',
    icon: FaPenRuler,
    text: 'Choose a model and share your logo, names and wording. We lay out the design with you.',
    image: design,
  },
  {
    key: 'engrave',
    title: 'Engrave',
    icon: FaBolt,
    text: 'Laser engraving and cutting make every letter and logo crisp, clean and permanent.',
    image: engrave,
  },
  {
    key: 'finish',
    title: 'Finish',
    icon: FaGem,
    text: 'Plates fixed, edges polished and every piece checked by hand before it leaves the workshop.',
    image: finish,
  },
  {
    key: 'deliver',
    title: 'Deliver',
    icon: FaGift,
    text: 'Packed safely and ready in time for your big day.',
    image: deliver,
  },
]
