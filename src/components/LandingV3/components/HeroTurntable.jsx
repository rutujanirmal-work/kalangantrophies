import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { FaArrowDown, FaStar, FaWhatsapp } from 'react-icons/fa6'
import { SITE_INFO, whatsappLink } from '../../common/constants/siteInfo'
import { V3_HERO, V3_TURNTABLE } from '../constants/heroContent'
import { timeline } from '../constants/turntableTimeline'
import TrophyOrbit from './TrophyOrbit'

const N = V3_TURNTABLE.length
const pad = (n) => String(n).padStart(2, '0')

// Version 3 hero: the trophy photos turn on an invisible circle. While you scroll through the
// (tall) section the stage stays pinned; each trophy comes in from the left, spins a full turn at
// the front and circles away. Scroll is the only control. Around the trophies, one job per corner:
// what the shop is (top left), the trophy in front (bottom left), rating + quote (bottom right).
function HeroTurntable() {
  const section = useRef(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const [front, setFront] = useState(0)
  const frontRef = useRef(0)
  const item = V3_TURNTABLE[front]

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const f = timeline(p).front
    if (f !== frontRef.current) {
      frontRef.current = f
      setFront(f)
    }
  })

  return (
    <section ref={section} aria-label="The Kalangan collection" className="relative h-[500svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Giant number behind the trophies */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={front}
              initial={{ y: '30%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={{ y: '-30%', opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="-mt-[12svh] font-v3-display text-[80vw] leading-none text-v3-stone sm:text-[50vw] lg:text-[min(46rem,80svh)]"
            >
              {pad(front + 1)}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* The trophies on their invisible circle */}
        <TrophyOrbit progress={scrollYProgress} />

        {/* Top-left: what the shop is */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-0 top-0 mx-auto max-w-7xl px-6 pt-20 sm:pt-24 lg:px-10 lg:pt-28"
        >
          <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-v3-brass uppercase sm:text-xs sm:tracking-[0.2em]">
            {V3_HERO.eyebrow}
          </p>
          <h1 className="mt-2.5 max-w-[19rem] text-[1.65rem] leading-[1.12] sm:max-w-md sm:text-4xl lg:text-[2.2rem]">
            {V3_HERO.title} <em className="text-v3-brass">{V3_HERO.highlight}</em>
          </h1>
        </motion.div>

        {/* Bottom: the front trophy's name (left), reviews + quote (right) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto flex max-w-7xl flex-col gap-4 px-6 pb-6 sm:flex-row sm:items-end sm:justify-between lg:px-10 lg:pb-10">
          <TrophyName item={item} index={front} />
          <QuoteBox />
        </div>

        <ScrollHint progress={scrollYProgress} />
      </div>
    </section>
  )
}

// The front trophy's name: letters roll in when it changes
function TrophyName({ item, index }) {
  return (
    <div aria-live="polite">
      <p className="font-v3-display text-sm text-v3-muted tabular-nums">
        <span className="text-v3-brass">{pad(index + 1)}</span> / {pad(N)}
      </p>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={item.id} exit={{ opacity: 0, y: -10, transition: { duration: 0.25 } }}>
          <h2 className="-mb-[0.15em] mt-1 flex overflow-hidden pb-[0.25em] text-3xl leading-[1.05] sm:text-5xl lg:text-6xl" aria-label={item.name}>
            {[...item.name].map((ch, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                initial={{ y: '100%', rotate: 8 }}
                animate={{ y: '0%', rotate: 0 }}
                transition={{ duration: 0.55, delay: i * 0.025, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block origin-bottom-left whitespace-pre"
              >
                {ch}
              </motion.span>
            ))}
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-2 text-sm text-v3-muted"
          >
            {item.detail}
          </motion.p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

// Google rating + WhatsApp quote button
function QuoteBox() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-auto flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-3"
    >
      <a
        href={SITE_INFO.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-xs text-v3-muted transition hover:text-v3-ink sm:text-sm"
      >
        <span className="flex items-center gap-1 font-semibold text-v3-ink">
          <FaStar className="size-3.5 text-v3-brass" />
          {SITE_INFO.google.rating}
        </span>
        <span className="whitespace-nowrap">
          · {SITE_INFO.google.reviews} <span className="hidden sm:inline">Google </span>reviews
        </span>
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2.5 rounded-full bg-v3-ink py-2.5 pr-2.5 pl-4 text-xs font-semibold whitespace-nowrap text-v3-porcelain transition hover:bg-v3-brass sm:py-2 sm:pr-2 sm:pl-5 sm:text-sm"
      >
        <FaWhatsapp className="size-4 text-[#25d366] transition group-hover:text-v3-porcelain" />
        {V3_HERO.cta}
        <span className="hidden size-8 place-items-center rounded-full bg-v3-porcelain text-v3-ink transition duration-300 group-hover:translate-x-0.5 sm:grid">
          <FaArrowDown className="size-3 -rotate-90" />
        </span>
      </a>
    </motion.div>
  )
}

// Fades away once you start scrolling
function ScrollHint({ progress }) {
  const [shown, setShown] = useState(true)
  useMotionValueEvent(progress, 'change', (v) => setShown(v < 0.02))
  return (
    <AnimatePresence>
      {shown && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 1.2 } }}
          exit={{ opacity: 0 }}
          className="pointer-events-none absolute top-1/2 right-6 hidden -translate-y-1/2 items-center gap-2 text-xs font-semibold tracking-wider whitespace-nowrap text-v3-muted uppercase [writing-mode:vertical-rl] lg:flex"
        >
          {V3_HERO.scrollHint}
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>
            <FaArrowDown className="size-3 text-v3-brass" />
          </motion.span>
        </motion.p>
      )}
    </AnimatePresence>
  )
}

export default HeroTurntable
