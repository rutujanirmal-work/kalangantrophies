import { FaGoogle, FaQuoteLeft, FaStar } from 'react-icons/fa6'

// One Google review: stars, quote, reviewer initial + name, topic tag.
function TestimonialCard({ review }) {
  return (
    <figure className="group mx-2 flex w-[19rem] shrink-0 flex-col rounded-3xl border border-ivory-200 bg-ivory-50 p-6 shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition duration-500 ease-luxe hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-card sm:w-[23rem] sm:p-7">
      <div className="flex items-center justify-between">
        <span className="flex gap-0.5 text-gold-500" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }, (_, i) => (
            <FaStar key={i} className="size-3.5" />
          ))}
        </span>
        <FaQuoteLeft className="size-6 text-gold-500/25 transition duration-500 group-hover:text-gold-500/50" />
      </div>

      <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-ink-900">“{review.quote}”</blockquote>

      <figcaption className="mt-6 flex items-center gap-3 border-t border-ivory-200 pt-5">
        <span className="bg-gold-metal grid size-10 shrink-0 place-items-center rounded-full font-display text-lg text-noir-950">
          {review.name.charAt(0)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-ink-900">{review.name}</span>
          <span className="flex items-center gap-1.5 text-xs text-ink-600">
            <FaGoogle className="size-3" /> Google review
          </span>
        </span>
        <span className="rounded-full bg-ivory-100 px-3 py-1 text-[0.7rem] font-medium whitespace-nowrap text-gold-700">
          {review.tag}
        </span>
      </figcaption>
    </figure>
  )
}

export default TestimonialCard
