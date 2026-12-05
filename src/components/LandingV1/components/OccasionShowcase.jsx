import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { fadeUp, stagger } from '../../common/animations/variants'
import { OCCASION_HEADING, OCCASION_PANELS } from '../constants/occasionShowcase'
import OccasionPanel from './OccasionPanel'
import OccasionCarousel from './OccasionCarousel'

// "Shop by occasion": back on the dark stage.
// Desktop = accordion of 5 tall panels. Phone/tablet = swipe carousel.
function OccasionShowcase() {
  const listRef = useRef(null)
  const inView = useInView(listRef, { once: true, amount: 0.4 })
  const [active, setActive] = useState(null)

  // Once the panels have risen in, open the first one by itself to show how it works
  useEffect(() => {
    if (!inView) return
    const timer = setTimeout(() => setActive((a) => a ?? 0), 900)
    return () => clearTimeout(timer)
  }, [inView])

  return (
    <section aria-labelledby="occasions-title" className="grain relative overflow-hidden bg-noir-950 py-20 sm:py-28">
      <div className="bg-spotlight pointer-events-none absolute inset-x-0 top-0 h-[60%] opacity-50" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <motion.p variants={fadeUp} className="label flex items-center gap-3 text-gold-500">
              <span className="h-px w-8 bg-gold-500" />
              {OCCASION_HEADING.label}
            </motion.p>
            <motion.h2
              id="occasions-title"
              variants={fadeUp}
              className="mt-4 max-w-xl text-4xl leading-[1.05] font-medium text-ivory-50 sm:text-5xl lg:text-6xl"
            >
              {OCCASION_HEADING.title} <em className="text-gold-gradient pr-1">{OCCASION_HEADING.highlight}</em>
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} className="max-w-sm text-sm leading-relaxed text-noir-300 sm:text-base">
            {OCCASION_HEADING.intro}
          </motion.p>
        </motion.div>

        <div className="mt-12 sm:mt-16">
          <motion.ul
            ref={listRef}
            variants={stagger(0.1)}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            className="hidden h-[36rem] gap-3 lg:flex xl:h-[38rem]"
          >
            {OCCASION_PANELS.map((occasion, i) => (
              <OccasionPanel
                key={occasion.slug}
                occasion={occasion}
                index={i}
                open={active === i}
                onOpen={() => setActive(i)}
              />
            ))}
          </motion.ul>

          <OccasionCarousel panels={OCCASION_PANELS} />
        </div>
      </div>
    </section>
  )
}

export default OccasionShowcase
