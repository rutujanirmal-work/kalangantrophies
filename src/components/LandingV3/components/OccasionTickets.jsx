import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import { FaArrowDown } from 'react-icons/fa6'
import { V3_OCCASIONS, V3_OCCASIONS_HEAD } from '../constants/occasionsContent'
import { frontOf, progressFor } from '../constants/ticketTimeline'
import { useIsPhone } from '../hooks/useIsPhone'
import OccasionTicket from './OccasionTicket'

// Section 4: the occasions as a stack of event tickets. The section is tall and the stage stays
// pinned; scrolling tears the top ticket off along its perforation and the next one moves up.
// Each ticket's stub builds an award kit for "how many people?" and books it on WhatsApp.
function OccasionTickets() {
  const section = useRef(null)
  const tabs = useRef(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 24, mass: 0.6 })
  const phone = useIsPhone()
  const [front, setFront] = useState(0)
  const [counts, setCounts] = useState(() => Object.fromEntries(V3_OCCASIONS.map((o) => [o.id, o.count.start])))

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const f = frontOf(p)
    if (f !== front) setFront(f)
  })

  // On phone the tabs are one scrolling row: keep the current one in view
  useEffect(() => {
    const row = tabs.current
    const btn = row?.children[front]
    if (!btn || row.scrollWidth <= row.clientWidth) return
    row.scrollTo({ left: btn.offsetLeft - (row.clientWidth - btn.offsetWidth) / 2, behavior: 'smooth' })
  }, [front])

  // Tabs: scroll to where that ticket is on top
  const goTo = (i) => {
    const el = section.current
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + progressFor(i) * (el.offsetHeight - window.innerHeight), behavior: 'smooth' })
  }

  return (
    <section id="occasions" ref={section} aria-labelledby="occasions-title" className="relative h-[420svh]">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-20 pb-4 lg:pb-6">
        <div className="px-6 text-center">
          <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.2em] text-v3-brass uppercase">
            <span className="h-px w-8 bg-v3-brass" />
            {V3_OCCASIONS_HEAD.eyebrow}
            <span className="h-px w-8 bg-v3-brass" />
          </p>
          <h2 id="occasions-title" className="mt-2 text-[2rem] leading-[1.05] sm:text-5xl lg:text-[3.2rem]">
            {V3_OCCASIONS_HEAD.title} <em className="text-v3-brass">{V3_OCCASIONS_HEAD.highlight}</em>
          </h2>
        </div>

        {/* The stack */}
        <div className="relative mx-auto mt-4 grid min-h-0 w-full max-w-5xl flex-1 place-items-center px-4 pb-6 sm:mt-6 sm:px-6 md:pb-14">
          {V3_OCCASIONS.map((occ, i) => (
            <OccasionTicket
              key={occ.id}
              occasion={occ}
              index={i}
              progress={smooth}
              phone={phone}
              active={i === front}
              count={counts[occ.id]}
              setCount={(n) => setCounts((c) => ({ ...c, [occ.id]: n }))}
            />
          ))}
        </div>

        {/* Occasion tabs */}
        <nav aria-label="Occasions" className="relative z-10 mt-3 flex flex-col items-center gap-2 px-4 sm:mt-5">
          <ol ref={tabs} className="relative flex max-w-full gap-1.5 overflow-x-auto [scrollbar-width:none] sm:flex-wrap sm:justify-center">
            {V3_OCCASIONS.map((occ, i) => (
              <li key={occ.id}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={front === i ? 'true' : undefined}
                  className="rounded-full border border-v3-ink/15 px-3 py-1 text-xs whitespace-nowrap font-semibold text-v3-ink/70 transition hover:border-v3-brass hover:text-v3-ink aria-[current=true]:border-v3-ink aria-[current=true]:bg-v3-ink aria-[current=true]:text-v3-porcelain sm:px-4 sm:py-1.5 sm:text-sm"
                >
                  {occ.label}
                </button>
              </li>
            ))}
          </ol>
          <p
            className={`hidden items-center gap-2 text-xs font-semibold text-v3-muted transition-opacity sm:flex ${front === V3_OCCASIONS.length - 1 ? 'opacity-0' : ''}`}
          >
            <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>
              <FaArrowDown className="size-3 text-v3-brass" />
            </motion.span>
            {V3_OCCASIONS_HEAD.hint}
          </p>
        </nav>
      </div>
    </section>
  )
}

export default OccasionTickets
