import { useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'

// Card leans toward the mouse (max `max` degrees) with a soft light glare that follows it.
// Mouse only: touch and reduced-motion users get a still card.
export function useTilt(max = 8) {
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const reduceMotion = useReducedMotion()
  const spring = { stiffness: 220, damping: 20 }

  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring)
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring)
  const gx = useTransform(px, (v) => `${v * 100}%`)
  const gy = useTransform(py, (v) => `${v * 100}%`)
  const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.55), transparent 55%)`

  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse' || reduceMotion) return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const reset = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return { style: { rotateX, rotateY, transformPerspective: 900 }, glare, onPointerMove, onPointerLeave: reset, reset }
}
