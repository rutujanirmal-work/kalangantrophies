import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion } from 'motion/react'
import { FaArrowLeft, FaArrowRight, FaGoogle, FaStar } from 'react-icons/fa6'
import { initials } from '../constants/reviewsContent'
import HighlightedQuote from './HighlightedQuote'

const AUTOPLAY = 7 // seconds per review
const SWIPE = 80 // px of drag that counts as a swipe

// A deck of review cards: the top card shows one review big, the next two peek out behind it.
// Swipe/drag the card, use the arrows or tap a face to move. It also moves on its own
// (progress line), pausing while you hover, focus or the section is off screen.
function ReviewStage({ reviews, topic }) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduceMotion = useReducedMotion()
  const [[index, dir], setState] = useState([0, 1])
  const [paused, setPaused] = useState(false)
  const progress = useMotionValue(0)
  const total = reviews.length
  const review = reviews[index % total]

  // A new topic starts from the first matching review
  const [lastTopic, setLastTopic] = useState(topic)
  if (lastTopic !== topic) {
    setLastTopic(topic)
    setState([0, 1])
  }

  const go = (step) => setState(([i]) => [(i + step + total) % total, step >= 0 ? 1 : -1])
  const goTo = (i) => setState(([cur]) => [i, i >= cur ? 1 : -1])

  // Start the progress line again for every new review
  useEffect(() => progress.set(0), [index, topic, progress])

  useEffect(() => {
    if (paused || !inView || reduceMotion || total < 2) return
    const left = 1 - progress.get()
    const controls = animate(progress, 1, {
      duration: AUTOPLAY * left,
      ease: 'linear',
      onComplete: () => go(1),
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, inView, reduceMotion, index, topic, total])

  const behind = [1, 2].filter((k) => k < total).map((k) => reviews[(index + k) % total])

  return (
    <div
      ref={ref}
      className="min-w-0"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative">
        {/* Cards waiting behind */}
        {behind.map((r, k) => (
          <motion.div
            key={r.name}
            aria-hidden="true"
            layout
            animate={{ rotate: k === 0 ? 2.5 : -2.5, y: (k + 1) * 16, scale: 1 - (k + 1) * 0.04 }}
            transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            className="absolute inset-0 rounded-[2rem] border border-v2-line bg-v2-mist"
            style={{ zIndex: 2 - k }}
          />
        ))}

        {/* Top card */}
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.figure
            key={`${topic}-${review.name}`}
            custom={dir}
            variants={{
              enter: (d) => ({ opacity: 0, x: d * 60, rotate: d * 4, scale: 0.96 }),
              center: { opacity: 1, x: 0, rotate: 0, scale: 1 },
              exit: (d) => ({ opacity: 0, x: d * -260, rotate: d * -10, transition: { duration: 0.35 } }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            drag={total > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => {
              if (info.offset.x < -SWIPE) go(1)
              else if (info.offset.x > SWIPE) go(-1)
            }}
            className="relative z-10 flex min-h-[22rem] cursor-grab touch-pan-y flex-col rounded-[2rem] border border-v2-line bg-v2-white p-7 shadow-v2-float select-none active:cursor-grabbing sm:min-h-[23rem] sm:p-10"
          >
            <div className="flex items-start justify-between gap-4">
              <span aria-hidden="true" className="font-v2-display text-8xl leading-[0.6] font-bold text-v2-gold/25">
                “
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-v2-champagne px-3 py-1 text-xs font-semibold text-v2-gold-dark">
                {review.tag}
              </span>
            </div>

            <blockquote className="mt-4 font-v2-display text-xl leading-snug font-medium text-v2-ink/80 sm:text-2xl lg:text-[1.7rem]">
              <HighlightedQuote review={review} topic={topic} />
            </blockquote>

            <figcaption className="mt-auto flex items-center gap-3 pt-8">
              <span className="grid size-11 place-items-center rounded-full bg-v2-ink font-v2-display text-sm font-bold text-v2-white">
                {initials(review.name)}
              </span>
              <div>
                <p className="font-semibold">{review.name}</p>
                <p className="flex items-center gap-1.5 text-xs text-v2-muted">
                  <span className="flex gap-0.5 text-v2-gold" aria-label="5 stars">
                    {Array.from({ length: 5 }, (_, i) => (
                      <FaStar key={i} className="size-3" />
                    ))}
                  </span>
                  <FaGoogle className="ml-1 size-3" /> Google review
                </p>
              </div>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      {/* Controls: faces to jump, counter, arrows, autoplay line */}
      <div className="mt-12 flex items-center gap-4">
        <div className="hidden min-w-0 flex-1 items-center -space-x-2 overflow-hidden py-1 pl-1 sm:flex">
          {reviews.map((r, i) => (
            <button
              key={r.name}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show review by ${r.name}`}
              aria-current={i === index || undefined}
              className={`grid size-9 shrink-0 place-items-center rounded-full border-2 border-v2-white text-[0.65rem] font-bold transition duration-300 hover:z-10 hover:-translate-y-1 ${
                i === index ? 'z-10 scale-110 bg-v2-gold text-v2-white' : 'bg-v2-stage text-v2-ink/70'
              }`}
            >
              {initials(r.name)}
            </button>
          ))}
        </div>
        <p className="mr-auto shrink-0 font-v2-display sm:mr-0 text-sm font-semibold tabular-nums text-v2-muted">
          <span className="text-v2-ink">{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
        </p>
        <div className="flex shrink-0 gap-2">
          {[
            [-1, FaArrowLeft, 'Previous review'],
            [1, FaArrowRight, 'Next review'],
          ].map(([step, Icon, label]) => (
            <button
              key={label}
              type="button"
              onClick={() => go(step)}
              disabled={total < 2}
              aria-label={label}
              className="grid size-11 place-items-center rounded-full border border-v2-line transition duration-300 hover:border-v2-ink hover:bg-v2-ink hover:text-v2-white disabled:opacity-30"
            >
              <Icon className="size-3.5" />
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 h-0.5 overflow-hidden rounded-full bg-v2-line">
        <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-v2-gold" />
      </div>
    </div>
  )
}

export default ReviewStage
