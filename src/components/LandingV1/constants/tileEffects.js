import { EASE_LUXE } from '../../common/animations/variants'

// Shared by the category tiles: reveal wipe + pointer-following gold spotlight.

// Tile wipes up into view
export const tileReveal = {
  hidden: { clipPath: 'inset(100% 0% 0% 0% round 1.5rem)' },
  show: { clipPath: 'inset(0% 0% 0% 0% round 1.5rem)', transition: { duration: 1.1, ease: EASE_LUXE } },
}

// Photo settles from a zoom while the tile reveals
export const imageReveal = {
  hidden: { scale: 1.25 },
  show: { scale: 1, transition: { duration: 1.6, ease: EASE_LUXE } },
}

// Moves the spotlight with the pointer (CSS variables, so React doesn't re-render)
export const followPointer = (e) => {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`)
}

export const spotlightClass =
  'pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-[radial-gradient(260px_circle_at_var(--x,50%)_var(--y,50%),rgb(230_199_122/0.22),transparent_70%)]'
