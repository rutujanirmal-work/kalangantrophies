import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { EASE_LUXE } from '../../common/animations/variants'
import { WHY_EXPLORE, WHY_POINTS } from '../constants/whyContent'

const LENS = 0.46 // lens size, as a share of the photo's width
// Keep the glass inside the photo (it hovers next to points near the edge)
const clamp = (v) => Math.min(100 - LENS * 50, Math.max(LENS * 50, v))
const GLIDE = { type: 'spring', stiffness: 120, damping: 20, mass: 0.9 }

// Inside the lens the photo is drawn `zoom` times bigger and shifted so that
// the point (x, y in %) sits in the lens centre. Values are % of the lens size.
const lensImage = ({ x, y, zoom }) => ({
  width: `${(zoom / LENS) * 100}%`,
  left: `${((LENS / 2 - (x / 100) * zoom) / LENS) * 100}%`,
  top: `${((LENS / 2 - (y / 100) * zoom) / LENS) * 100}%`,
})

// The whole trophy stays in view; a magnifying glass glides to the chosen point and shows
// that part up close. On "the whole piece" the glass steps away.
function LensStage({ active, onPick }) {
  const reduceMotion = useReducedMotion()
  const point = WHY_POINTS[active]
  const zoomed = point.zoom > 1
  const glide = reduceMotion ? { duration: 0 } : GLIDE

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[26rem] lg:mr-0 lg:max-w-[min(100%,30rem,64svh)]">
      {/* Photo */}
      <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] bg-v2-stage shadow-v2-card">
        <motion.img
          src={WHY_EXPLORE.image}
          alt={WHY_EXPLORE.alt}
          loading="lazy"
          animate={{ scale: zoomed ? 1 : 1.04, filter: zoomed ? 'saturate(0.85) brightness(0.97)' : 'saturate(1) brightness(1)' }}
          transition={{ duration: 0.8, ease: EASE_LUXE }}
          className="size-full object-cover"
        />
      </div>

      {/* Points */}
      {WHY_POINTS.map((p, i) => {
        if (p.zoom === 1) return null
        const on = i === active
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => onPick(i)}
            aria-label={`Look closer: ${p.part}`}
            aria-pressed={on}
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            className={`absolute z-10 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-v2-white font-v2-display text-xs font-bold text-v2-white shadow-lg transition duration-300 hover:scale-110 ${
              on && zoomed ? 'pointer-events-none opacity-0' : 'bg-v2-ink/70 backdrop-blur-md hover:bg-v2-gold'
            }`}
          >
            {i + 1}
          </button>
        )
      })}

      {/* The magnifying glass */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          left: `${clamp(point.x)}%`,
          top: `${clamp(point.y)}%`,
          scale: zoomed ? 1 : 0,
          opacity: zoomed ? 1 : 0,
        }}
        transition={glide}
        style={{ width: `${LENS * 100}%` }}
        className="pointer-events-none absolute z-20 aspect-square -translate-x-1/2 -translate-y-1/2"
      >
        {/* Handle */}
        {/* Handle: on the side away from the photo's edge */}
        <span
          className={`absolute top-[78%] h-[44%] w-[13%] origin-top rounded-full bg-linear-to-b from-[#3a2a17] to-[#140e06] shadow-lg transition-[left,rotate] duration-700 ${
            point.x > 50 ? 'left-[9%] rotate-45' : 'left-[78%] -rotate-45'
          }`}
        />

        {/* Glass */}
        <div className="absolute inset-0 overflow-hidden rounded-full border-[6px] border-v2-white bg-v2-stage shadow-[0_20px_40px_-12px_rgba(60,35,0,0.55)] ring-2 ring-v2-gold">
          <motion.img
            src={WHY_EXPLORE.image}
            alt=""
            initial={false}
            animate={lensImage(point)}
            transition={glide}
            className="absolute max-w-none"
          />
          {/* Glass shine */}
          <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.55),transparent_45%)]" />
        </div>

        {/* What we're looking at */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={point.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-full bg-v2-ink px-3 py-1 text-xs font-semibold whitespace-nowrap text-v2-white"
          >
            {point.part} · {point.zoom}×
          </motion.span>
        </AnimatePresence>
      </motion.div>

      <p className="absolute -bottom-9 left-1/2 -translate-x-1/2 text-xs font-semibold whitespace-nowrap text-v2-muted">
        {WHY_EXPLORE.hint}
      </p>
    </div>
  )
}

export default LensStage
