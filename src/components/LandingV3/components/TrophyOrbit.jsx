import { useEffect, useLayoutEffect, useRef } from 'react'
import { animate, motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { V3_TURNTABLE } from '../constants/heroContent'
import { N, timeline } from '../constants/turntableTimeline'

const STEP = (Math.PI * 2) / N

// The trophy photos on an invisible turning circle. Scroll drives it: the next trophy comes in from
// the left, takes the front, spins a full turn, then circles away to the right and round the back.
// No table is drawn: only the trophies move.
function TrophyOrbit({ progress }) {
  const stage = useRef(null)
  const smooth = useSpring(progress, { stiffness: 110, damping: 26, mass: 0.6 })
  const radius = useMotionValue(400)
  const tilt = useMotionValue(0.2)
  const intro = useMotionValue(1.6) // extra turn at load, so the trophies swing in

  useEffect(() => {
    const controls = animate(intro, 0, { duration: 2, ease: [0.22, 1, 0.36, 1], delay: 0.15 })
    return () => controls.stop()
  }, [intro])

  // Circle size follows the stage width
  useLayoutEffect(() => {
    const el = stage.current
    const fit = () => {
      const w = el.offsetWidth
      radius.set(w < 640 ? w * 0.4 : Math.min(w * 0.31, 500))
      tilt.set(w < 640 ? 0.32 : 0.2)
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [radius, tilt])

  return (
    <div ref={stage} className="pointer-events-none absolute inset-0 select-none">
      {V3_TURNTABLE.map((item, i) => (
        <OrbitItem key={item.id} item={item} index={i} smooth={smooth} radius={radius} tilt={tilt} intro={intro} />
      ))}
    </div>
  )
}

function OrbitItem({ item, index, smooth, radius, tilt, intro }) {
  // Where this trophy sits on the circle: 0 = front, + = coming in from the left, − = leaving right
  const theta = useTransform(() => (index - timeline(smooth.get()).platter + intro.get()) * STEP)
  const depth = useTransform(() => (Math.cos(theta.get()) + 1) / 2) // 1 = front, 0 = back

  const x = useTransform(() => -Math.sin(theta.get()) * radius.get())
  const y = useTransform(() => -(1 - depth.get()) * radius.get() * tilt.get())
  const scale = useTransform(() => 0.4 + 0.6 * depth.get() ** 1.8)
  const opacity = useTransform(() => 0.2 + 0.8 * depth.get())
  const zIndex = useTransform(() => Math.round(depth.get() * 100))
  const filter = useTransform(() => `blur(${((1 - depth.get()) * 3).toFixed(2)}px)`)
  // A full turn at the front, plus a slight turn-in on the sides
  const rotateY = useTransform(
    () => timeline(smooth.get()).spins[index] * 360 + Math.sin(theta.get()) * 32,
  )
  // The floor shadow narrows as the trophy turns side-on
  const shadowX = useTransform(() => 0.35 + 0.65 * Math.abs(Math.cos((rotateY.get() * Math.PI) / 180)))

  return (
    <motion.div
      style={{ x, y, scale, opacity, zIndex, filter }}
      className="absolute bottom-[30svh] left-1/2 -ml-[min(16svh,9rem)] h-[min(40svh,22rem)] w-[min(32svh,18rem)] origin-bottom sm:bottom-[21svh] sm:-ml-[min(24svh,15rem)] sm:h-[min(60svh,38rem)] sm:w-[min(48svh,30rem)]"
    >
      <motion.span
        aria-hidden="true"
        style={{ scaleX: shadowX }}
        className="absolute inset-x-[12%] -bottom-[3%] h-[7%] rounded-[50%] bg-v3-ink/25 blur-md"
      />
      {/* Front photo, plus a flipped copy on the back so the engraving never reads mirrored mid-spin */}
      <motion.div
        style={{ rotateY, transformPerspective: 1200, transformStyle: 'preserve-3d' }}
        className="relative h-full w-full"
      >
        <img
          src={item.image}
          alt={item.alt}
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain object-bottom backface-hidden"
        />
        <img
          src={item.image}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute inset-0 h-full w-full rotate-y-180 object-contain object-bottom backface-hidden"
        />
      </motion.div>
    </motion.div>
  )
}

export default TrophyOrbit
