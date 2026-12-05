import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FaArrowRight, FaCheck, FaStar, FaWhatsapp } from 'react-icons/fa6'
import { EASE_LUXE } from '../../common/animations/variants'
import { whatsappLink } from '../../common/constants/siteInfo'
import { V2_HERO, V2_HERO_INTERVAL, V2_HERO_SLIDES } from '../constants/heroContent'
import { useAutoCycle } from '../hooks/useAutoCycle'
import HeroStage from './HeroStage'

// Lines blur in one after another on load
const line = {
  hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
  show: (i) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1, ease: EASE_LUXE, delay: 0.3 + i * 0.12 },
  }),
}

// Version 2 hero: white page, bold headline whose middle word flips in sync with
// the award on the stage (champions → cup, stars → star trophy, …).
function HeroSection() {
  const [hovering, setHovering] = useState(false)
  const { index, goTo, running } = useAutoCycle(V2_HERO_SLIDES.length, V2_HERO_INTERVAL, hovering)
  const word = V2_HERO_SLIDES[index].word

  return (
    <section aria-labelledby="v2-hero-title" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-10">
        <div>
          <motion.p
            variants={line}
            initial="hidden"
            animate="show"
            custom={0}
            className="inline-flex items-center gap-2 rounded-full bg-v2-champagne px-3.5 py-1.5 text-xs font-semibold"
          >
            <FaStar className="size-3 text-v2-gold" />
            {V2_HERO.badge}
          </motion.p>

          <h1 id="v2-hero-title" className="mt-6 text-[2.6rem] leading-[0.98] font-bold sm:text-6xl xl:text-7xl">
            <motion.span variants={line} initial="hidden" animate="show" custom={1} className="block">
              {V2_HERO.before}
            </motion.span>
            {/* The changing word: slides up out of a mask, its box resizes smoothly.
                Extra right padding so the italic slant of the last letter isn't clipped by the mask. */}
            <motion.span variants={line} initial="hidden" animate="show" custom={2} className="block">
              <motion.span layout className="relative inline-flex overflow-hidden pr-[0.16em] pb-[0.1em] align-bottom">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={word}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.7, ease: EASE_LUXE }}
                    className="inline-block text-v2-gold italic"
                  >
                    {word}
                  </motion.span>
                </AnimatePresence>
              </motion.span>
            </motion.span>
            <motion.span variants={line} initial="hidden" animate="show" custom={3} className="block">
              {V2_HERO.after}
            </motion.span>
          </h1>

          <motion.p
            variants={line}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-6 max-w-lg text-base leading-relaxed text-v2-muted sm:text-lg"
          >
            {V2_HERO.text}
          </motion.p>

          <motion.div variants={line} initial="hidden" animate="show" custom={5} className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-v2-gold pr-2 pl-7 font-semibold text-v2-white transition hover:bg-v2-gold-dark"
            >
              <FaWhatsapp className="size-5" />
              {V2_HERO.primaryCta}
              <span className="grid size-10 place-items-center rounded-full bg-v2-white text-v2-gold transition duration-300 group-hover:translate-x-1">
                <FaArrowRight className="size-3.5" />
              </span>
            </a>
            <a
              href="#products"
              className="inline-flex h-14 items-center rounded-full border border-v2-ink/15 px-7 font-semibold transition hover:border-v2-ink hover:bg-v2-ink hover:text-v2-white"
            >
              {V2_HERO.secondaryCta}
            </a>
          </motion.div>

          <motion.ul
            variants={line}
            initial="hidden"
            animate="show"
            custom={6}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-v2-muted"
          >
            {V2_HERO.facts.map((fact) => (
              <li key={fact} className="inline-flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-v2-champagne text-v2-gold">
                  <FaCheck className="size-2.5" />
                </span>
                {fact}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1.2, ease: EASE_LUXE, delay: 0.4 }}
          className="mx-auto w-full max-w-sm lg:mr-0 lg:max-w-[27rem] xl:max-w-[29rem]"
        >
          <HeroStage
            slides={V2_HERO_SLIDES}
            index={index}
            goTo={goTo}
            running={running}
            interval={V2_HERO_INTERVAL}
            onHoverChange={setHovering}
          />
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
