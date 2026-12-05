import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { FaArrowsLeftRight } from 'react-icons/fa6'
import { EASE_LUXE } from '../../common/animations/variants'

// Drag the line (or use arrow keys) to compare the blank plate with the engraved one.
// The first time it comes into view it sweeps across once, to show it can be dragged.
function BeforeAfter({ before, after, alt }) {
  const ref = useRef(null)
  const [pos, setPos] = useState(50) // % from the left where the line is
  const touched = useRef(false)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!inView || reduceMotion) return
    const controls = animate(50, [50, 88, 12, 50], {
      duration: 2.6,
      ease: EASE_LUXE,
      delay: 0.4,
      onUpdate: (v) => !touched.current && setPos(v),
    })
    return () => controls.stop()
  }, [inView, reduceMotion])

  const moveTo = (clientX) => {
    const r = ref.current.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }
  const onPointerDown = (e) => {
    touched.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    moveTo(e.clientX)
  }
  const onPointerMove = (e) => e.currentTarget.hasPointerCapture(e.pointerId) && moveTo(e.clientX)
  const onKeyDown = (e) => {
    const step = e.shiftKey ? 10 : 4
    if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - step))
    else if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + step))
    else return
    touched.current = true
    e.preventDefault()
  }

  return (
    <div
      ref={ref}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      className="relative size-full cursor-ew-resize touch-pan-y overflow-hidden rounded-[1.5rem] select-none"
    >
      <img src={after} alt={alt} draggable="false" className="absolute inset-0 size-full object-cover" />
      <img
        src={before}
        alt=""
        draggable="false"
        className="absolute inset-0 size-full object-cover"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />

      <span className="absolute top-4 left-4 rounded-full bg-v2-ink/70 px-3 py-1.5 text-xs font-semibold text-v2-white backdrop-blur-md">
        Before
      </span>
      <span className="absolute top-4 right-4 rounded-full bg-v2-gold px-3 py-1.5 text-xs font-semibold text-v2-white">After</span>

      {/* The line and its handle */}
      <div className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-v2-white shadow-[0_0_12px_rgba(0,0,0,0.35)]" style={{ left: `${pos}%` }}>
        <span
          role="slider"
          tabIndex={0}
          aria-label="Compare the plate before and after engraving"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={onKeyDown}
          className="absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-v2-white bg-v2-gold text-v2-white shadow-lg outline-none focus-visible:ring-4 focus-visible:ring-v2-gold/50"
        >
          <FaArrowsLeftRight className="size-4" />
        </span>
      </div>
    </div>
  )
}

export default BeforeAfter
