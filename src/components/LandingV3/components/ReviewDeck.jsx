import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react'
import { FaArrowDown, FaArrowRight, FaGoogle, FaStar } from 'react-icons/fa6'
import { SITE_INFO } from '../../common/constants/siteInfo'
import {
  REVIEW_MENTIONS,
  V3_REVIEWS,
  V3_REVIEWS_HEAD,
  V3_REVIEW_PLACES,
  initials,
} from '../constants/reviewsContent'

const N = V3_REVIEWS.length
const GAP = 16
const clamp01 = (v) => Math.min(1, Math.max(0, v))
const ease = (t) => t * t * (3 - 2 * t)

// When card `i` is dealt (0 → 1). The last card is not dealt; it straightens at the end.
const DEAL_START = 0.06
const DEAL_EACH = 0.2
const dealOf = (p, i) => ease(clamp01((p - DEAL_START - i * DEAL_EACH) / 0.24))
const dealtCount = (p) => V3_REVIEWS.slice(0, N - 1).filter((_, i) => dealOf(p, i) > 0.5).length

// How each card sits in the stack before it is dealt
const STACK_TILT = [-5, 4, -3, 6, 0]
const STACK_Y = [0, 6, 12, 18, 24]

// Section 6: five real Google reviews on small cards, stacked in the middle. Scrolling deals them
// out into one line: the 1st card to place 1, the 2nd to place 2, the 3rd to place 4, the 4th to
// place 5, while the bottom card stays in the middle. On phone (no room for five in a line) the
// top card is dealt off to the side each time, so the next one can be read.
function ReviewDeck() {
  const section = useRef(null)
  const stage = useRef(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.6 })
  const [width, setWidth] = useState(1200)
  const [dealt, setDealt] = useState(0)

  useEffect(() => {
    const el = stage.current
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const d = dealtCount(p)
    if (d !== dealt) setDealt(d)
  })

  // Five cards in a line if they can be at least 168px wide, else the phone deck
  const lineCard = Math.min(250, (width - 4 * GAP) / 5)
  const line = lineCard >= 168
  const cardW = line ? lineCard : Math.min(320, width - 24)

  // In the line every card is as tall as the longest review needs (no more), so they line up
  const [lineH, setLineH] = useState(0)
  useLayoutEffect(() => {
    if (!line) return
    let live = true
    const measure = () => {
      if (!live) return
      const cards = [...stage.current.querySelectorAll('figure')]
      cards.forEach((c) => (c.style.height = 'auto'))
      const tallest = Math.max(...cards.map((c) => c.offsetHeight))
      // put it back straight away (React will not re-render if the number did not change)
      cards.forEach((c) => (c.style.height = `${tallest}px`))
      setLineH(tallest)
    }
    measure()
    // again once the fonts are in, since they change how the text wraps
    document.fonts.ready.then(measure)
    return () => {
      live = false
    }
  }, [line, cardW])

  return (
    <section id="reviews" ref={section} aria-labelledby="reviews-title" className="relative h-[330svh]">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-20 pb-6 lg:pb-8">
        <div className="px-5 text-center">
          <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.2em] text-v3-brass uppercase">
            <span className="h-px w-8 bg-v3-brass" />
            {V3_REVIEWS_HEAD.eyebrow}
            <span className="h-px w-8 bg-v3-brass" />
          </p>
          <h2 id="reviews-title" className="mt-2 text-[2.1rem] leading-[1.05] sm:text-5xl lg:text-[3.2rem]">
            {V3_REVIEWS_HEAD.title} <em className="text-v3-brass">{V3_REVIEWS_HEAD.highlight}</em>
          </h2>
          <a
            href={SITE_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-v3-stone bg-v3-porcelain px-4 py-1.5 text-sm font-semibold shadow-v3-soft transition hover:border-v3-brass"
          >
            <span className="font-v3-display text-2xl leading-none">{SITE_INFO.google.rating}</span>
            <FaStar className="size-3.5 text-v3-brass" />
            <span className="text-v3-ink/75">{SITE_INFO.google.reviews} Google reviews</span>
          </a>
        </div>

        {/* The cards */}
        <div ref={stage} className="relative mx-auto grid w-full max-w-[84rem] min-h-0 flex-1 place-items-center px-3 py-4 sm:px-8">
          {V3_REVIEWS.map((r, i) => (
            <DeckCard
              key={r.name}
              review={r}
              index={i}
              progress={progress}
              line={line}
              cardW={cardW}
              height={line ? lineH || undefined : undefined}
              stageW={width}
              dealt={dealt}
            />
          ))}
        </div>

        {/* Hint, then the mentions once all are dealt */}
        <div className="relative mx-auto mt-4 h-16 w-full max-w-4xl px-5 text-center sm:mt-6">
          <p
            className={`absolute inset-x-0 top-2 flex items-center justify-center gap-2 text-xs font-semibold text-v3-ink/60 transition-opacity duration-500 ${
              dealt === N - 1 ? 'opacity-0' : ''
            }`}
          >
            <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>
              <FaArrowDown className="size-3 text-v3-brass" />
            </motion.span>
            {V3_REVIEWS_HEAD.hint}
          </p>
          <div
            className={`absolute inset-x-0 top-0 flex flex-col items-center gap-2 transition-opacity duration-500 ${
              dealt === N - 1 ? '' : 'pointer-events-none opacity-0'
            }`}
          >
            <ul className="flex flex-wrap justify-center gap-1.5">
              {REVIEW_MENTIONS.slice(0, line ? 5 : 3).map((m) => (
                <li key={m.label} className="rounded-full border border-v3-ink/15 px-3 py-1 text-xs font-semibold text-v3-ink sm:text-sm">
                  {m.label} <span className="text-v3-brass tabular-nums">{m.count}</span>
                </li>
              ))}
            </ul>
            <a
              href={SITE_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-v3-ink underline-offset-4 hover:text-v3-brass hover:underline"
            >
              {V3_REVIEWS_HEAD.readAll}
              <FaArrowRight className="size-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// One card. In the stack it sits slightly turned; when dealt it lifts, flies to its place and lands straight.
function DeckCard({ review, index, progress, line, cardW, height, stageW, dealt }) {
  const last = index === N - 1
  const place = V3_REVIEW_PLACES[index]
  // Where it ends up, from the middle (px)
  const targetX = line ? (place - 2) * (cardW + GAP) : -(stageW / 2 + cardW)

  const t = () => (last ? 0 : dealOf(progress.get(), index))
  const settle = () => (last ? ease(clamp01((progress.get() - (DEAL_START + (N - 1) * DEAL_EACH)) / 0.12)) : t())
  const lift = () => Math.sin(Math.PI * t())

  const x = useTransform(() => t() * targetX)
  const y = useTransform(() => STACK_Y[index] * (1 - settle()) - lift() * (line ? 70 : 40) - (line ? 0 : t() * 60))
  const rotate = useTransform(() => STACK_TILT[index] * (1 - settle()) + lift() * (place < 2 ? -7 : 7) - (line ? 0 : t() * 14))
  const scale = useTransform(() => 1 + lift() * 0.06)
  // On top while flying and after landing; the stack below keeps its order
  const zIndex = useTransform(() => (t() > 0 ? 20 + index : 10 - index))

  // On phone the card being read is the top of what is left; in the line every card is readable
  const readable = line ? true : index === dealt

  return (
    <motion.figure
      style={{ x, y, rotate, scale, zIndex, width: cardW, height }}
      aria-hidden={!readable}
      className="[grid-area:1/1] flex flex-col overflow-hidden rounded-2xl border border-v3-stone bg-v3-porcelain p-4 text-left shadow-[0_18px_34px_-20px_rgb(40_30_10/0.55)] sm:p-5"
    >
      <p className="flex items-center gap-2 text-[0.6rem] font-semibold tracking-[0.18em] text-v3-ink uppercase">
        <FaGoogle className="size-3 text-v3-brass" />
        {V3_REVIEWS_HEAD.source}
      </p>
      <blockquote
        className={`mt-3 flex-1 font-v3-display leading-[1.3] text-v3-ink ${line ? 'text-[clamp(1rem,1.25vw,1.2rem)]' : 'text-[1.3rem]'}`}
      >
        “
        {review.quote}
        ”
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-2.5 border-t border-v3-ink/10 pt-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#f8e7b0,#c9963f_60%,#8a6420)] text-[0.65rem] font-bold text-[#3a2810]">
          {initials(review.name)}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-v3-ink">{review.name}</span>
          <span className="block truncate text-xs text-v3-ink/65">{review.tag}</span>
        </span>
      </figcaption>
    </motion.figure>
  )
}

export default ReviewDeck
