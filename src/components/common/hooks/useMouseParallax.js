import { useEffect } from 'react'
import { useMotionValue, useSpring } from 'motion/react'

// Returns spring-smoothed x/y motion values that follow the mouse (±strength px).
// Stays at 0 on touch devices and for users who prefer reduced motion.
export function useMouseParallax(strength = 12) {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 60, damping: 20, mass: 0.6 })
  const y = useSpring(rawY, { stiffness: 60, damping: 20, mass: 0.6 })

  useEffect(() => {
    const disabled =
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (disabled) return

    const onMove = (e) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2 * strength)
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2 * strength)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [rawX, rawY, strength])

  return { x, y }
}
