import { useState } from 'react'
import { motion } from 'motion/react'
import { FaArrowRight, FaStar } from 'react-icons/fa6'
import { SITE_INFO } from '../../common/constants/siteInfo'
import { REVIEW_TOPICS, V2_REVIEWS, V2_REVIEWS_HEADING } from '../constants/reviewsContent'
import ReviewStage from './ReviewStage'

// Version 2, section 6: real Google reviews as a swipeable deck. Pick a topic
// (Engraving, Quality…) to see only the reviews that talk about it, with those words highlighted.
function ReviewsSection() {
  const [topic, setTopic] = useState('all')
  const list = topic === 'all' ? V2_REVIEWS : V2_REVIEWS.filter((r) => r.topics.includes(topic))
  const { rating, reviews } = SITE_INFO.google

  return (
    <section id="reviews" aria-labelledby="v2-reviews-title" className="overflow-x-clip bg-v2-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-10">
        <div>
          <p className="flex items-center gap-3 text-sm font-semibold tracking-wider text-v2-gold uppercase">
            <span className="h-px w-8 bg-v2-gold" />
            {V2_REVIEWS_HEADING.eyebrow}
          </p>
          <h2 id="v2-reviews-title" className="mt-4 text-4xl leading-[1.05] font-bold sm:text-5xl">
            {V2_REVIEWS_HEADING.title} <span className="text-v2-gold italic">{V2_REVIEWS_HEADING.highlight}</span>
          </h2>

          <div className="mt-8 flex items-center gap-4">
            <p className="font-v2-display text-5xl font-bold tracking-tight">{rating}</p>
            <div>
              <p className="flex gap-0.5 text-v2-gold" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <FaStar key={i} className="size-4" />
                ))}
              </p>
              <p className="mt-1 text-sm text-v2-muted">
                from <span className="font-semibold text-v2-ink">{reviews} Google reviews</span>
              </p>
            </div>
          </div>

          <p className="mt-10 text-sm font-semibold text-v2-muted">{V2_REVIEWS_HEADING.hint}</p>
          <div role="group" aria-label="Filter reviews by topic" className="mt-3 flex flex-wrap gap-2">
            {REVIEW_TOPICS.map((t) => {
              const count = t.id === 'all' ? V2_REVIEWS.length : V2_REVIEWS.filter((r) => r.topics.includes(t.id)).length
              const on = topic === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTopic(t.id)}
                  aria-pressed={on}
                  className={`relative rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                    on ? 'border-v2-ink text-v2-white' : 'border-v2-line text-v2-ink hover:border-v2-ink/40'
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="v2-review-topic"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-v2-ink"
                    />
                  )}
                  <span className="relative">
                    {t.label}
                    <span className={`ml-1.5 text-xs tabular-nums ${on ? 'text-v2-gold' : 'text-v2-muted'}`}>{count}</span>
                  </span>
                </button>
              )
            })}
          </div>

          <a
            href={SITE_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center gap-2 font-semibold text-v2-ink underline decoration-v2-gold decoration-2 underline-offset-[6px]"
          >
            {V2_REVIEWS_HEADING.readAll}
            <FaArrowRight className="size-3 transition duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        <ReviewStage reviews={list} topic={topic} />
      </div>
    </section>
  )
}

export default ReviewsSection
