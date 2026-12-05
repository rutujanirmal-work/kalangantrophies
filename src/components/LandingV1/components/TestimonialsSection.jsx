import { motion } from 'motion/react'
import { FaArrowRight, FaGoogle, FaStar } from 'react-icons/fa6'
import CountUp from '../../common/animations/CountUp'
import Marquee from '../../common/animations/Marquee'
import { fadeUp, stagger } from '../../common/animations/variants'
import { SITE_INFO } from '../../common/constants/siteInfo'
import { REVIEW_MENTIONS, TESTIMONIALS, TESTIMONIALS_HEADING } from '../constants/testimonialsContent'
import TestimonialCard from './TestimonialCard'

const half = Math.ceil(TESTIMONIALS.length / 2)
const ROW_ONE = TESTIMONIALS.slice(0, half)
const ROW_TWO = TESTIMONIALS.slice(half)

// Real Google reviews: a rating card, then two rows of review cards drifting in
// opposite directions (they pause when hovered so people can read). The rows stay
// inside the same max-w-7xl container as every other section.
function TestimonialsSection() {
  return (
    <section aria-labelledby="testimonials-title" className="overflow-hidden bg-ivory-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="grid items-end gap-10 lg:grid-cols-[1fr_auto]"
        >
          <div>
            <motion.p variants={fadeUp} className="label flex items-center gap-3 text-gold-700">
              <span className="h-px w-8 bg-gold-500" />
              {TESTIMONIALS_HEADING.label}
            </motion.p>
            <motion.h2
              id="testimonials-title"
              variants={fadeUp}
              className="mt-4 max-w-xl text-4xl leading-[1.05] font-medium text-ink-900 sm:text-5xl lg:text-6xl"
            >
              {TESTIMONIALS_HEADING.title} <em className="text-gold-700">{TESTIMONIALS_HEADING.highlight}</em>
            </motion.h2>
            <motion.div variants={fadeUp} className="mt-6">
              <p className="label text-[0.6rem] text-ink-600">{TESTIMONIALS_HEADING.mentionsLabel}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {REVIEW_MENTIONS.map((m) => (
                  <li key={m.label} className="rounded-full border border-ivory-400 px-3 py-1 text-xs text-ink-600">
                    {m.label} <span className="ml-1 font-semibold text-gold-700">{m.count}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Google rating card */}
          <motion.a
            variants={fadeUp}
            href={SITE_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="grain group relative flex items-center gap-6 overflow-hidden rounded-3xl bg-noir-950 p-6 text-ivory-50 shadow-card transition duration-500 ease-luxe hover:-translate-y-1 hover:shadow-glow sm:p-8"
          >
            <span className="bg-spotlight absolute inset-0 opacity-70" />
            <span className="relative">
              <span className="flex items-end gap-2 font-display text-6xl leading-none sm:text-7xl">
                <CountUp to={SITE_INFO.google.rating} decimals={1} />
              </span>
              <span className="mt-3 flex gap-1 text-gold-500">
                {Array.from({ length: 5 }, (_, i) => (
                  <FaStar key={i} className="size-4" />
                ))}
              </span>
            </span>
            <span className="relative border-l border-noir-700 pl-6">
              <span className="flex items-center gap-2 text-sm font-semibold">
                <FaGoogle className="size-4 text-gold-300" />
                <CountUp to={SITE_INFO.google.reviews} /> reviews
              </span>
              <span className="mt-3 inline-flex items-center gap-2 text-sm text-gold-300">
                {TESTIMONIALS_HEADING.readAll}
                <FaArrowRight className="size-3 transition duration-500 ease-luxe group-hover:translate-x-1" />
              </span>
            </span>
          </motion.a>
        </motion.div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-6 sm:mt-16 lg:px-10">
        {/* Bordered box that holds both review rows (no faded edges) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4 overflow-hidden rounded-[2rem] border border-gold-500/25 bg-ivory-100 py-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.6)] sm:py-8"
        >
          <Marquee speed={28} fade={false} className="py-1">
            {ROW_ONE.map((review) => (
              <TestimonialCard key={review.name} review={review} />
            ))}
          </Marquee>
          <Marquee speed={28} reverse fade={false} className="py-1">
            {ROW_TWO.map((review) => (
              <TestimonialCard key={review.name} review={review} />
            ))}
          </Marquee>
        </motion.div>
      </div>
    </section>
  )
}

export default TestimonialsSection
