import { motion } from 'motion/react'
import { splitQuote } from '../constants/reviewsContent'

// The review text with its key phrases "marked" by a gold highlighter that sweeps in.
// With a topic picked, only that topic's phrases get the full highlight.
function HighlightedQuote({ review, topic }) {
  const parts = splitQuote(review.quote, review.marks)
  const marked = parts.filter((p) => p.topic)

  return (
    <>
      {parts.map((part, i) => {
        if (!part.topic) return <span key={i}>{part.text}</span>
        const strong = topic === 'all' || topic === part.topic
        const order = marked.indexOf(part)
        return (
          <motion.mark
            key={i}
            initial={{ backgroundSize: '0% 100%' }}
            animate={{ backgroundSize: strong ? '100% 100%' : '0% 100%' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.45 + order * 0.35 }}
            className={`box-decoration-clone rounded-[0.2em] bg-transparent bg-linear-to-r from-v2-gold/30 to-v2-gold/30 bg-no-repeat px-[0.08em] transition-colors duration-500 ${
              strong ? 'text-v2-ink' : 'text-inherit'
            }`}
          >
            {part.text}
          </motion.mark>
        )
      })}
    </>
  )
}

export default HighlightedQuote
