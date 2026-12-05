import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { EASE_LUXE } from './variants'

// A number that rolls up from 0 to `to` the first time it scrolls into view.
// Screen readers get the final value only; reduced-motion users see the final value.
function CountUp({ to, decimals = 0, duration = 1.8, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()
  const format = (value) => value.toFixed(decimals)

  useEffect(() => {
    const el = ref.current
    if (!el || reduceMotion) return
    if (!inView) {
      el.textContent = format(0)
      return
    }
    const controls = animate(0, to, {
      duration,
      ease: EASE_LUXE,
      onUpdate: (value) => {
        el.textContent = format(value)
      },
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduceMotion, to, decimals, duration])

  return (
    <>
      <span ref={ref} aria-hidden="true" className={`tabular-nums ${className}`}>
        {format(to)}
      </span>
      <span className="sr-only">{format(to)}</span>
    </>
  )
}

export default CountUp
