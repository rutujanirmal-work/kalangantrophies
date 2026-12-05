import { useState } from 'react'
import { useMotionValueEvent, useScroll } from 'motion/react'

// `scrolled`: page has scrolled past the top. `hidden`: user is scrolling down (hide the header).
export function useHeaderScroll({ threshold = 24, hideAfter = 320 } = {}) {
  const { scrollY } = useScroll()
  const [state, setState] = useState({ scrolled: false, hidden: false })

  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0
    const scrolled = current > threshold
    const hidden = current > hideAfter && current > previous
    setState((s) => (s.scrolled === scrolled && s.hidden === hidden ? s : { scrolled, hidden }))
  })

  return state
}
