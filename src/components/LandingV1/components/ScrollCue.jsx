import { motion } from 'motion/react'

// "Scroll" hint at the bottom of the hero: a gold dot sliding down a line.
function ScrollCue() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2, duration: 1 }}
      className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
      aria-hidden="true"
    >
      <span className="label text-[0.6rem] text-noir-500">Scroll</span>
      <span className="relative h-12 w-px overflow-hidden bg-noir-700">
        <motion.span
          className="absolute inset-x-0 top-0 h-4 bg-gold-500"
          animate={{ y: ['-100%', '300%'] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </span>
    </motion.div>
  )
}

export default ScrollCue
