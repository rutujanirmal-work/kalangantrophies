import { AnimatePresence, motion } from 'motion/react'
import { fadeUp } from '../../common/animations/variants'
import OccasionDetails from './OccasionDetails'

// Desktop: one tall panel of the accordion. Hover, focus or click opens it: it widens,
// the photo lights up and slowly zooms, a gold line runs along the top, the text rises.
// Closed: a dimmed photo with the number and the title turned on its side.
function OccasionPanel({ occasion, index, open, onOpen }) {
  const Icon = occasion.icon
  return (
    <motion.li
      variants={fadeUp}
      onMouseEnter={onOpen}
      className={`relative min-w-0 basis-0 overflow-hidden rounded-3xl bg-noir-900 transition-[flex-grow] duration-700 ease-luxe ${
        open ? 'grow-[5]' : 'grow'
      }`}
    >
      {/* Photo: fills the closed panel; in the open panel it moves to the right side, so the
          whole trophy and its engraving stay visible next to the text */}
      <span
        className={`absolute inset-y-0 right-0 overflow-hidden transition-[width] duration-700 ease-luxe ${
          open ? 'w-[58%] mask-l-from-70%' : 'w-full'
        }`}
      >
        <img
          src={occasion.image}
          alt=""
          width="900"
          height="1350"
          loading="lazy"
          decoding="async"
          style={{ objectPosition: occasion.position }}
          className={`size-full object-cover transition-all ease-luxe ${
            open ? 'scale-105 brightness-100 grayscale-0 duration-[6s]' : 'scale-100 brightness-[0.45] grayscale-[0.6] duration-700'
          }`}
        />
      </span>
      <span
        className={`absolute inset-0 transition-opacity duration-700 ${
          open ? 'bg-linear-to-r from-noir-950 via-noir-950/70 via-45% to-transparent to-60%' : 'bg-linear-to-t from-noir-950/80 to-transparent'
        }`}
      />
      <span
        className={`absolute inset-x-0 top-0 h-0.5 origin-left bg-linear-to-r from-gold-700 via-gold-300 to-gold-700 transition-transform duration-1000 ease-luxe ${
          open ? 'scale-x-100' : 'scale-x-0'
        }`}
      />

      {/* Closed state: a button, so keyboard users can open the panel too */}
      <button
        type="button"
        onClick={onOpen}
        onFocus={onOpen}
        aria-expanded={open}
        aria-label={`Show ${occasion.name}`}
        tabIndex={open ? -1 : 0}
        className={`absolute inset-0 flex flex-col items-center justify-between py-8 text-ivory-50 transition-opacity duration-500 ${
          open ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <span className="label text-[0.65rem] text-gold-300">{String(index + 1).padStart(2, '0')}</span>
        <span className="font-display text-xl whitespace-nowrap [writing-mode:vertical-rl] rotate-180 xl:text-2xl">
          {occasion.name}
        </span>
        <span className="grid size-10 place-items-center rounded-full border border-gold-500/40 text-gold-300">
          <Icon className="size-4" />
        </span>
      </button>

      {/* Open state. Fixed width, so the text doesn't reflow while the panel widens. */}
      <AnimatePresence>
        {open && (
          <OccasionDetails
            key="details"
            occasion={occasion}
            index={index}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="absolute bottom-0 left-0 w-[21rem] p-8 xl:w-[26rem] xl:p-10"
          />
        )}
      </AnimatePresence>
    </motion.li>
  )
}

export default OccasionPanel
