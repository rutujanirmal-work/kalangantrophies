import { useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from 'motion/react'

// Endless horizontal scroller. Children are rendered twice so the loop is seamless.
// Pauses on hover/focus, fades out at both edges, stays still for reduced-motion users.
// `reverse` scrolls left-to-right instead. `fade={false}` turns off the soft edges.
function Marquee({ children, speed = 40, reverse = false, fade = true, className = '' }) {
  const x = useMotionValue(0)
  const trackRef = useRef(null)
  const paused = useRef(false)
  const reduceMotion = useReducedMotion()

  useAnimationFrame((_, delta) => {
    if (reduceMotion || paused.current || !trackRef.current) return
    const loopWidth = trackRef.current.scrollWidth / 2
    if (!loopWidth) return
    const step = (speed * delta) / 1000
    let next = x.get() + (reverse ? step : -step)
    if (next <= -loopWidth) next += loopWidth
    if (next > 0) next -= loopWidth
    x.set(next)
  })

  const pause = () => (paused.current = true)
  const resume = () => (paused.current = false)

  return (
    <div
      className={`overflow-hidden ${fade ? 'mask-x-from-90%' : ''} ${className}`}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
    >
      <motion.div ref={trackRef} style={{ x }} className="flex w-max">
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true" inert>
          {children}
        </div>
      </motion.div>
    </div>
  )
}

export default Marquee
