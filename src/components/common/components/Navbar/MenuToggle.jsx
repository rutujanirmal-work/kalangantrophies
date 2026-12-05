import { motion } from 'motion/react'
import { EASE_LUXE } from '../../animations/variants'

// Hamburger that morphs into an X.
function MenuToggle({ open, onClick }) {
  const line = 'absolute left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-ivory-50'
  const transition = { duration: 0.4, ease: EASE_LUXE }
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open}
      aria-controls="mobile-menu"
      className="border-hairline relative size-11 shrink-0 rounded-full lg:hidden"
    >
      <motion.span
        className={line}
        initial={false}
        animate={{ top: open ? '50%' : '35%', rotate: open ? 45 : 0 }}
        transition={transition}
      />
      <motion.span
        className={line}
        style={{ top: '50%' }}
        initial={false}
        animate={{ opacity: open ? 0 : 1, scaleX: open ? 0 : 1 }}
        transition={transition}
      />
      <motion.span
        className={line}
        initial={false}
        animate={{ top: open ? '50%' : '65%', rotate: open ? -45 : 0 }}
        transition={transition}
      />
    </button>
  )
}

export default MenuToggle
