import { motion } from 'motion/react'
import { EASE_LUXE } from './variants'

const wordVariants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.9, ease: EASE_LUXE } },
}

// One word that slides up from behind a mask. Put several inside a parent
// motion element that uses the `stagger()` variant so they rise one by one.
function RevealWord({ children, className = '' }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
      <motion.span variants={wordVariants} className={`inline-block ${className}`}>
        {children}
      </motion.span>
    </span>
  )
}

export default RevealWord
