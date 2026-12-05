import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import { STORY_STEPS } from '../constants/storyContent'

const STEP_COUNT = STORY_STEPS.length
const pad = (n) => String(n).padStart(2, '0')

// Desktop: the section pins to the screen while you scroll through the 4 steps.
// A gold rail fills up, the active step lights up and the photo crossfades.
function StoryPinned() {
  const trackRef = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })
  const rail = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setActive(Math.min(STEP_COUNT - 1, Math.floor(p * STEP_COUNT)))
  })

  // Clicking a step scrolls the page to that step
  const goTo = (i) => {
    const track = trackRef.current
    const scrollable = track.offsetHeight - window.innerHeight
    const top = track.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + ((i + 0.5) / STEP_COUNT) * scrollable, behavior: 'smooth' })
  }

  return (
    <div ref={trackRef} className="relative hidden h-[320svh] lg:block">
      <div className="sticky top-0 flex h-svh items-center">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_1.1fr] items-center gap-16 px-10">
          {/* Steps with a progress rail */}
          <div className="relative pl-10">
            <span className="absolute top-2 bottom-2 left-0 w-px bg-ivory-400" />
            <motion.span
              style={{ scaleY: rail }}
              className="absolute top-2 bottom-2 left-0 w-px origin-top bg-linear-to-b from-gold-300 via-gold-500 to-gold-700"
            />
            <ol className="space-y-2">
              {STORY_STEPS.map((step, i) => {
                const isActive = i === active
                const Icon = step.icon
                return (
                  <li key={step.key} className="relative">
                    {/* Dot on the rail */}
                    <span
                      className={`absolute top-6 -left-10 size-2.5 -translate-x-1/2 rounded-full border transition duration-500 ${
                        i <= active ? 'border-gold-500 bg-gold-500 shadow-glow' : 'border-ivory-400 bg-ivory-50'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={isActive ? 'step' : undefined}
                      className="group w-full py-3 text-left"
                    >
                      <span className="flex items-center gap-5">
                        <span
                          className={`font-display text-sm transition duration-500 ${isActive ? 'text-gold-700' : 'text-ink-600/50'}`}
                        >
                          {pad(i + 1)}
                        </span>
                        <span
                          className={`font-display text-4xl transition duration-500 ease-luxe xl:text-5xl ${
                            isActive ? 'text-ink-900' : 'text-ink-600/35 group-hover:text-ink-600/60'
                          }`}
                        >
                          {step.title}
                        </span>
                        <Icon
                          className={`size-4 text-gold-700 transition duration-500 ease-luxe ${
                            isActive ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
                          }`}
                        />
                      </span>
                      {/* Description opens under the active step (grid-rows trick: height 0 → auto) */}
                      <span
                        className={`grid transition-all duration-700 ease-luxe ${isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                      >
                        <span className="overflow-hidden">
                          <span className="block max-w-sm pt-3 pl-10 leading-relaxed text-ink-600">{step.text}</span>
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* Photo frame: photos stacked, the active one fades and settles in */}
          {/* Width is capped by the screen height (4:5 photo, max 78svh tall), so the gold ring
              always hugs the photo instead of stretching across the whole column */}
          <div className="relative mx-auto w-full max-w-[calc(78svh*0.8)]">
            <span className="absolute -inset-3 rounded-[2.5rem] border border-gold-500/30" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-noir-950 shadow-card">
              {STORY_STEPS.map((step, i) => (
                <img
                  key={step.key}
                  src={step.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 size-full object-cover transition-all duration-1000 ease-luxe ${
                    i === active ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
                  }`}
                />
              ))}
              <span className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-noir-950/90 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-8">
                <p className="label text-gold-300">
                  Step {pad(active + 1)} · {STORY_STEPS[active].title}
                </p>
                <p className="font-display text-7xl leading-none text-ivory-50/15">
                  {pad(active + 1)}
                  <span className="text-3xl">/{pad(STEP_COUNT)}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StoryPinned
