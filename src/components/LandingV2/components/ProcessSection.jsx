import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa6'
import { whatsappLink } from '../../common/constants/siteInfo'
import { V2_PROCESS_HEADING, V2_PROCESS_STEPS } from '../constants/processContent'
import { useMediaQuery } from '../hooks/useMediaQuery'
import ProcessStepCard from './ProcessStepCard'

const CARD = 'w-[86vw] sm:w-[34rem] lg:w-[min(60rem,74vw)]'

// Version 2, section 5: a dark "workshop" band. On desktop the section pins and scrolling
// down slides the steps sideways (horizontal scroll), with a progress line and step tabs.
// On phones it is a swipeable row. Each step has its own live visual.
function ProcessSection() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const desktop = useMediaQuery('(min-width: 1024px)')
  const [distance, setDistance] = useState(0) // how far the row slides, in px
  const [stops, setStops] = useState([]) // scroll progress (0–1) where each step is in place
  const [active, setActive] = useState(0)

  // Measure how wide the row is compared with the screen
  useLayoutEffect(() => {
    if (!desktop) return
    const measure = () => {
      const track = trackRef.current
      const d = Math.max(0, track.scrollWidth - window.innerWidth)
      const cards = [...track.querySelectorAll('article')]
      const first = cards[0]?.offsetLeft ?? 0
      setDistance(d)
      setStops(cards.map((c) => (d ? Math.min(1, (c.offsetLeft - first) / d) : 0)))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [desktop])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (!stops.length) return
    const nearest = stops.reduce((best, s, i) => (Math.abs(s - p) < Math.abs(stops[best] - p) ? i : best), 0)
    setActive(nearest)
  })

  const jumpTo = (i) => {
    if (desktop) {
      const el = sectionRef.current
      const top = el.getBoundingClientRect().top + window.scrollY
      window.scrollTo({ top: top + (stops[i] ?? 0) * (el.offsetHeight - window.innerHeight), behavior: 'smooth' })
    } else {
      trackRef.current.querySelectorAll('article')[i]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
      setActive(i)
    }
  }

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="v2-process-title"
      className="relative bg-v2-ink text-v2-white lg:h-[420svh]"
    >
      <div className="py-20 lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:overflow-hidden lg:pt-28 lg:pb-10">
        {/* Heading + step tabs with a progress line */}
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <div>
            <p className="flex items-center gap-3 text-sm font-semibold tracking-wider text-v2-gold uppercase">
              <span className="h-px w-8 bg-v2-gold" />
              {V2_PROCESS_HEADING.eyebrow}
            </p>
            <h2 id="v2-process-title" className="mt-4 text-4xl leading-[1.05] font-bold text-v2-white sm:text-5xl">
              {V2_PROCESS_HEADING.title} <span className="text-v2-gold italic">{V2_PROCESS_HEADING.highlight}</span>
            </h2>
          </div>

          <div className="w-full max-w-md">
            <div className="grid grid-cols-4 gap-2">
              {V2_PROCESS_STEPS.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => jumpTo(i)}
                  aria-current={active === i ? 'step' : undefined}
                  className={`text-left text-xs font-semibold transition-colors duration-300 sm:text-sm ${
                    active === i ? 'text-v2-white' : 'text-v2-white/40 hover:text-v2-white/70'
                  }`}
                >
                  <span className="block font-v2-display text-v2-gold tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  {s.label}
                </button>
              ))}
            </div>
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-v2-white/10">
              {desktop ? (
                <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left rounded-full bg-v2-gold" />
              ) : (
                <motion.div
                  animate={{ scaleX: (active + 1) / V2_PROCESS_STEPS.length }}
                  className="h-full origin-left rounded-full bg-v2-gold"
                />
              )}
            </div>
          </div>
        </div>

        {/* The row of steps */}
        <div className="mt-10 lg:mt-10 lg:min-h-0 lg:flex-1">
          <motion.div
            ref={trackRef}
            style={desktop ? { x } : undefined}
            onScroll={
              desktop
                ? undefined
                : (e) => {
                    const t = e.currentTarget
                    setActive(Math.round((t.scrollLeft / Math.max(1, t.scrollWidth - t.clientWidth)) * (V2_PROCESS_STEPS.length - 1)))
                  }
            }
            className="flex h-full snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] lg:snap-none lg:gap-6 lg:overflow-visible lg:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pb-0"
          >
            {V2_PROCESS_STEPS.map((step, i) => (
              <div key={step.id} className={`shrink-0 snap-center ${CARD}`}>
                <ProcessStepCard step={step} index={i} />
              </div>
            ))}

            {/* End of the row: a call to start */}
            <div className="flex w-[70vw] shrink-0 snap-center flex-col justify-center rounded-[2rem] bg-v2-gold p-8 sm:w-[22rem] lg:w-[24rem]">
              <p className="font-v2-display text-3xl leading-tight font-bold">Ready when you are.</p>
              <p className="mt-3 text-v2-white/85">Step one takes a minute: send us a message.</p>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-3 self-start rounded-full bg-v2-white py-2 pr-2 pl-5 font-semibold text-v2-ink"
              >
                <FaWhatsapp className="size-4 text-v2-gold" />
                Start on WhatsApp
                <span className="grid size-8 place-items-center rounded-full bg-v2-ink text-v2-white transition duration-300 group-hover:translate-x-1">
                  <FaArrowRight className="size-3" />
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ProcessSection
