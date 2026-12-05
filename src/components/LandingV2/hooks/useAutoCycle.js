import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

// Steps through `count` items every `interval` ms. Pauses while `paused` is true
// and for reduced-motion users. `goTo(i)` jumps and restarts the timer.
export function useAutoCycle(count, interval, paused = false) {
  const [index, setIndex] = useState(0)
  const [cycleKey, setCycleKey] = useState(0) // restarts the timer after a manual jump
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (paused || reduceMotion) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), interval)
    return () => clearTimeout(timer)
  }, [index, cycleKey, paused, reduceMotion, count, interval])

  const goTo = (i) => {
    setIndex(i)
    setCycleKey((k) => k + 1)
  }

  return { index, goTo, running: !paused && !reduceMotion }
}
