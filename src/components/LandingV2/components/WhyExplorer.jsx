import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion } from 'motion/react'
import { FaArrowRight, FaStar } from 'react-icons/fa6'
import { EASE_LUXE } from '../../common/animations/variants'
import { SITE_INFO } from '../../common/constants/siteInfo'
import { getOpenStatus } from '../../common/utils/businessHours'
import { WHY_EXPLORE, WHY_POINTS } from '../constants/whyContent'

const AUTOPLAY = 4 // seconds per point; the tour keeps going even after a click
const { lat, lng } = SITE_INFO.geo
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`

// The small extra under each reason
function PointExtra({ point }) {
  const [lang, setLang] = useState('en')

  if (point.samples) {
    const sample = point.samples.find((s) => s.lang === lang)
    return (
      <div className="mt-3">
        <div className="inline-flex rounded-full bg-v2-mist p-1 text-xs font-semibold" role="group" aria-label="Lettering">
          {point.samples.map((s) => (
            <button
              key={s.lang}
              type="button"
              onClick={() => setLang(s.lang)}
              aria-pressed={lang === s.lang}
              className={`rounded-full px-3 py-1 transition duration-300 ${lang === s.lang ? 'bg-v2-ink text-white' : 'text-v2-muted hover:text-v2-ink'}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={lang}
            lang={lang}
            initial={{ opacity: 0, filter: 'blur(4px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(4px)' }}
            className={`mt-2.5 rounded-xl bg-linear-to-br from-[#f3dc9d] via-[#d4a54a] to-[#e9c97c] px-4 py-2 text-center text-sm text-[#3b2a0e] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] ${
              lang === 'mr' ? 'font-v2-marathi text-base font-semibold' : 'font-v2-display font-bold'
            }`}
          >
            {sample.text}
          </motion.p>
        </AnimatePresence>
      </div>
    )
  }

  if (point.id === 'bulk') {
    return (
      <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.15 + i * 0.05 }}
            className="size-5 rounded-full bg-linear-to-br from-[#f3dc9d] to-v2-gold ring-2 ring-v2-white"
          />
        ))}
        <span className="ml-2 text-xs font-semibold text-v2-muted">same finish, every piece</span>
      </div>
    )
  }

  if (point.cta) {
    const status = getOpenStatus()
    return (
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 font-semibold text-v2-gold-dark"
        >
          {point.cta}
          <FaArrowRight className="size-3 transition duration-300 group-hover:translate-x-1" />
        </a>
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-v2-muted">
          <span className={`size-2 rounded-full ${status.isOpen ? 'bg-emerald-500' : 'bg-v2-red'}`} />
          {status.text}
        </span>
      </div>
    )
  }

  return (
    <div className="mt-3">
      <p className="flex items-center gap-3">
        <span className="font-v2-display text-3xl font-bold">{SITE_INFO.google.rating}</span>
        <span className="flex gap-0.5 text-v2-gold" aria-hidden="true">
          {Array.from({ length: 5 }, (_, i) => (
            <FaStar key={i} className="size-4" />
          ))}
        </span>
        <span className="text-sm text-v2-muted">{SITE_INFO.google.reviews} Google reviews</span>
      </p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {point.mentions.map((m) => (
          <li key={m} className="rounded-full border border-v2-line px-3 py-1 text-xs font-semibold">
            {m}
          </li>
        ))}
      </ul>
    </div>
  )
}

// The trophy photo on the left, heading and the list of reasons on the right.
// Picking a reason opens it. It tours the reasons by itself every 4 seconds (progress line), also after a click.
function WhyExplorer({ intro }) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const [clicks, setClicks] = useState(0) // restarts the 4 s count on every click
  const progress = useMotionValue(0)

  // Auto tour
  useEffect(() => {
    progress.set(0)
    if (!inView || reduceMotion) return
    // A plain timer moves on (exactly every 4 s); the line only shows the time passing
    const controls = animate(progress, 1, { duration: AUTOPLAY, ease: 'linear' })
    const timer = setTimeout(() => setActive((i) => (i + 1) % WHY_POINTS.length), AUTOPLAY * 1000)
    return () => {
      controls.stop()
      clearTimeout(timer)
    }
  }, [active, clicks, inView, reduceMotion, progress])

  // Jump to a point; the tour carries on from there
  const pick = (i) => {
    setActive(i)
    setClicks((c) => c + 1)
  }

  return (
    <div ref={ref} className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-x-14 lg:gap-y-6">
      {/* Heading */}
      <div className="lg:col-start-2 lg:row-start-1">{intro}</div>

      {/* The trophy */}
      <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
        <div className="relative mx-auto aspect-square w-full max-w-[22rem] overflow-hidden rounded-[2.5rem] bg-v2-stage shadow-v2-card sm:max-w-[26rem] lg:mr-0 lg:max-w-[min(100%,30rem,64svh)]">
          <img src={WHY_EXPLORE.image} alt={WHY_EXPLORE.alt} loading="lazy" className="size-full object-cover" />
        </div>
      </div>

      {/* The reasons */}
      <ol className="divide-y divide-v2-line border-y border-v2-line lg:col-start-2 lg:row-start-2">
        {WHY_POINTS.map((p, i) => {
          const on = i === active
          return (
            <li key={p.id} className="relative">
              <button
                type="button"
                onClick={() => pick(i)}
                aria-expanded={on}
                className="group flex w-full items-baseline gap-5 py-3.5 text-left"
              >
                <span
                  className={`font-v2-display text-sm font-bold tabular-nums transition-colors duration-300 ${on ? 'text-v2-gold' : 'text-v2-ink/30'}`}
                >
                  0{i + 1}
                </span>
                <span className="flex-1">
                  <span className="block text-xs font-semibold tracking-wider text-v2-muted uppercase">{p.part}</span>
                  <span
                    className={`mt-0.5 block font-v2-display font-bold transition-all duration-500 ease-luxe ${
                      on ? 'text-xl sm:text-2xl' : 'text-lg text-v2-ink/55 group-hover:text-v2-ink'
                    }`}
                  >
                    {p.title}
                  </span>
                </span>
              </button>

              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE_LUXE }}
                    className="overflow-hidden"
                  >
                    <div className="pb-4 pl-10">
                      <p className="max-w-md text-sm leading-relaxed text-v2-muted sm:text-[0.95rem]">{p.text}</p>
                      <PointExtra point={p} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Tour progress on the open row */}
              {on && (
                <motion.span
                  aria-hidden="true"
                  style={{ scaleX: progress }}
                  className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-v2-gold"
                />
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export default WhyExplorer
