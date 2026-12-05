import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { V2_OCCASIONS, V2_OCCASIONS_HEADING } from '../constants/occasionsContent'
import { PRICE_NOTE } from '../constants/productsContent'
import { useMediaQuery } from '../hooks/useMediaQuery'
import OccasionCard from './OccasionCard'

// Version 2, section 4: occasions as a deck of cards that stack while you scroll (desktop).
// A sticky chip bar shows which occasion you are on and jumps to any of them.
// Each card has its own kit builder that feeds the same shortlist as Products.
function OccasionsSection() {
  const deckRef = useRef(null)
  const chipsRef = useRef(null)
  const stacked = useMediaQuery('(min-width: 1024px)')
  const [active, setActive] = useState(0)
  const total = V2_OCCASIONS.length

  const { scrollYProgress } = useScroll({ target: deckRef, offset: ['start start', 'end end'] })
  // Which card is on screen (cards are about equally tall, so progress splits evenly)
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(Math.min(total - 1, Math.floor(p * total))))

  const jumpTo = (i) => {
    setActive(i)
    if (stacked) {
      // Each card's pinned stretch is one screen tall, right after the chip bar
      const top = deckRef.current.getBoundingClientRect().top + window.scrollY + chipsRef.current.offsetHeight
      window.scrollTo({ top: top + i * window.innerHeight + 2, behavior: 'smooth' })
    } else {
      deckRef.current.querySelector(`[data-occasion="${V2_OCCASIONS[i].id}"]`)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="occasions" aria-labelledby="v2-occasions-title" className="scroll-mt-24 py-20 lg:pt-28 lg:pb-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 text-sm font-semibold tracking-wider text-v2-gold uppercase">
            <span className="h-px w-8 bg-v2-gold" />
            {V2_OCCASIONS_HEADING.eyebrow}
          </p>
          <h2 id="v2-occasions-title" className="mt-5 text-4xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl">
            {V2_OCCASIONS_HEADING.title} <span className="text-v2-gold italic">{V2_OCCASIONS_HEADING.highlight}</span>
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-pretty text-v2-muted sm:text-lg">{V2_OCCASIONS_HEADING.text}</p>
        </div>

        <div ref={deckRef} className="relative mt-10 lg:mt-12">
          {/* Chip bar: sticks under the navbar while the deck is on screen */}
          <div ref={chipsRef} className="sticky top-20 z-20 -mx-6 px-6 py-3 lg:top-24 lg:mx-0 lg:px-0">
            <div className="flex gap-1 overflow-x-auto rounded-full border border-v2-line bg-v2-white/90 p-1.5 shadow-sm backdrop-blur-xl [scrollbar-width:none] sm:inline-flex">
              {V2_OCCASIONS.map((o, i) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => jumpTo(i)}
                  aria-current={active === i ? 'true' : undefined}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                    active === i ? 'text-v2-white' : 'text-v2-ink/70 hover:text-v2-ink'
                  }`}
                >
                  {active === i && (
                    <motion.span
                      layoutId="v2-occasion-chip"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-v2-gold"
                    />
                  )}
                  <span className="relative">{o.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:space-y-0">
            {V2_OCCASIONS.map((o, i) => (
              <OccasionCard key={o.id} occasion={o} index={i} total={total} progress={scrollYProgress} stacked={stacked} />
            ))}
          </div>
        </div>

        <p className="mt-6 text-xs text-v2-muted">* {PRICE_NOTE}</p>
      </div>
    </section>
  )
}

export default OccasionsSection
