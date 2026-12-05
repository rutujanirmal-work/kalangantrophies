import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import { FaCheck, FaWhatsapp } from 'react-icons/fa6'
import { whatsappLink } from '../../common/constants/siteInfo'
import { V3_PROCESS_HEAD, V3_PROCESS_STEPS } from '../constants/processContent'
import { progressFor, stepAt } from '../constants/processTimeline'
import PlateBench from './PlateBench'

const pad = (n) => String(n).padStart(2, '0')

// Section 5: how an award is made. The stage stays pinned while one brass plate goes through
// the four steps on scroll; the rail on the left (below on phone) follows along.
function ProcessBench() {
  const section = useRef(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.6 })
  const [step, setStep] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const s = stepAt(p)
    if (s !== step) setStep(s)
  })

  const goTo = (i) => {
    const el = section.current
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + progressFor(i) * (el.offsetHeight - window.innerHeight), behavior: 'smooth' })
  }

  const current = V3_PROCESS_STEPS[step]

  return (
    <section id="process" ref={section} aria-labelledby="process-title" className="relative h-[460svh]">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-20 pb-4 lg:pb-8">
        <div className="mx-auto grid min-h-0 w-full max-w-6xl flex-1 grid-cols-[minmax(0,1fr)] content-center gap-5 px-5 sm:px-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-14">
          {/* Heading + step rail */}
          <div className="flex flex-col text-center lg:text-left">
            <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.2em] text-v3-brass uppercase lg:justify-start">
              <span className="h-px w-8 bg-v3-brass" />
              {V3_PROCESS_HEAD.eyebrow}
            </p>
            <h2 id="process-title" className="mt-2 text-[2rem] leading-[1.05] sm:text-5xl lg:text-[3.2rem]">
              {V3_PROCESS_HEAD.title} <em className="text-v3-brass">{V3_PROCESS_HEAD.highlight}</em>
            </h2>

            {/* Desktop: the full rail */}
            <ol className="relative mt-8 hidden space-y-1 lg:block">
              <span className="absolute top-4 bottom-4 left-[1.05rem] w-px bg-v3-ink/15" />
              <motion.span
                style={{ scaleY: smooth }}
                className="absolute top-4 bottom-4 left-[1.05rem] w-px origin-top bg-v3-brass"
              />
              {V3_PROCESS_STEPS.map((st, i) => (
                <li key={st.id} className="relative">
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={i === step ? 'step' : undefined}
                    className="group flex w-full items-start gap-4 rounded-xl py-2 text-left"
                  >
                    <span
                      className={`relative grid size-[2.1rem] shrink-0 place-items-center rounded-full border text-xs font-bold tabular-nums transition ${
                        i < step
                          ? 'border-v3-brass bg-v3-brass text-v3-porcelain'
                          : i === step
                            ? 'border-v3-ink bg-v3-ink text-v3-porcelain'
                            : 'border-v3-ink/20 bg-v3-paper text-v3-ink/60 group-hover:border-v3-brass'
                      }`}
                    >
                      {i < step ? <FaCheck className="size-3" /> : pad(i + 1)}
                    </span>
                    <span className="min-w-0 pt-1">
                      <span
                        className={`block font-v3-display text-2xl leading-tight transition ${
                          i === step ? 'text-v3-ink' : 'text-v3-ink/50 group-hover:text-v3-ink'
                        }`}
                      >
                        {st.title}
                      </span>
                      <span
                        className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                          i === step ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <span className="overflow-hidden">
                          <span className="mt-1 block text-[0.95rem] leading-relaxed text-v3-ink/80">{st.text}</span>
                          <span className="mt-2 flex flex-wrap gap-1.5 pb-1">
                            {st.points.map((pt) => (
                              <span
                                key={pt}
                                className="rounded-full border border-v3-ink/15 px-2.5 py-0.5 text-xs font-semibold text-v3-ink"
                              >
                                {pt}
                              </span>
                            ))}
                          </span>
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>

            <a
              href={whatsappLink(V3_PROCESS_HEAD.ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 hidden w-fit items-center gap-2 rounded-full bg-v3-ink px-5 py-3 text-sm font-semibold text-v3-porcelain transition hover:bg-v3-brass lg:inline-flex"
            >
              <FaWhatsapp className="size-4 text-[#25d366]" />
              {V3_PROCESS_HEAD.cta}
            </a>
          </div>

          {/* The plate */}
          <div className="min-h-0 w-full max-lg:max-w-[min(100%,calc((100svh-24rem)*1.25))] max-lg:justify-self-center">
            <PlateBench progress={smooth} />
          </div>

          {/* Phone / tablet: the current step only */}
          <div className="text-center lg:hidden" aria-live="polite">
            <div className="flex items-center justify-center gap-1.5">
              {V3_PROCESS_STEPS.map((st, i) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Step ${i + 1}: ${st.label}`}
                  aria-current={i === step ? 'step' : undefined}
                  className={`h-1.5 rounded-full transition-all ${i === step ? 'w-8 bg-v3-ink' : i < step ? 'w-3 bg-v3-brass' : 'w-3 bg-v3-ink/20'}`}
                />
              ))}
            </div>
            <p className="mt-3 text-[0.65rem] font-semibold tracking-[0.2em] text-v3-brass uppercase">
              Step {pad(step + 1)} · {current.label}
            </p>
            <h3 className="mt-1 text-[1.7rem] leading-tight sm:text-3xl">{current.title}</h3>
            <p className="mx-auto mt-1 max-w-md text-sm leading-relaxed text-v3-ink/80">{current.text}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProcessBench
