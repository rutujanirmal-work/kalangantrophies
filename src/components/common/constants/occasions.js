import { FaBriefcase, FaCrown, FaFutbol, FaGraduationCap, FaHandsHolding } from 'react-icons/fa6'

// Shared by the Navbar dropdown, the Footer and the Occasions pages.
export const OCCASIONS = [
  {
    slug: 'corporate-awards',
    name: 'Corporate Awards',
    blurb: 'Annual awards, long service and recognition',
    icon: FaBriefcase,
  },
  {
    slug: 'sports-tournaments',
    name: 'Sports Tournaments',
    blurb: 'Cups, trophies and medals for every winner',
    icon: FaFutbol,
  },
  {
    slug: 'schools-colleges',
    name: 'Schools & Colleges',
    blurb: 'Prize distribution and academic honours',
    icon: FaGraduationCap,
  },
  {
    slug: 'felicitation',
    name: 'Felicitation & Satkar',
    nameMarathi: 'सत्कार',
    blurb: 'Manpatra and mementos for honoured guests',
    icon: FaHandsHolding,
  },
  {
    slug: 'pageants-competitions',
    name: 'Pageants & Competitions',
    blurb: 'Sashes and special trophies for the spotlight',
    icon: FaCrown,
  },
]
