import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useTilt } from '../hooks/useTilt'

// Name gets smaller as it gets longer, so it always fits the crystal
const nameSize = (s) => (s.length > 22 ? 'text-base' : s.length > 14 ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl')

// Crystal shapes. Every outline has 7 points (0–100 grid, clockwise from the top centre)
// so the crystal can morph smoothly from one shape to another.
const SHAPES = [
  {
    id: 'gem',
    label: 'Gem',
    outline: [[50, 0], [90, 16], [100, 42], [86, 100], [14, 100], [0, 42], [10, 16]],
    facets: [
      [[10, 16], [30, 32], [50, 0], [70, 32], [90, 16]],
      [[0, 42], [30, 32], [50, 37], [70, 32], [100, 42]],
    ],
    text: 'pt-[34%] pb-[6%]',
  },
  {
    id: 'shield',
    label: 'Shield',
    outline: [[50, 0], [100, 0], [100, 58], [50, 100], [50, 100], [0, 58], [0, 0]],
    facets: [[[7, 5], [93, 5], [93, 56], [50, 93], [7, 56], [7, 5]]],
    text: 'pt-[4%] pb-[26%]',
  },
  {
    id: 'peak',
    label: 'Peak',
    outline: [[50, 0], [100, 20], [100, 100], [100, 100], [0, 100], [0, 100], [0, 20]],
    facets: [[[0, 20], [50, 10], [100, 20]], [[50, 0], [50, 10]]],
    text: 'pt-[20%] pb-[4%]',
  },
]

const toPoints = (pts) => pts.map(([x, y]) => `${x},${y}`).join(' ')
const toClip = (pts) => `polygon(${pts.map(([x, y]) => `${x}% ${y}%`).join(', ')})`

// A crystal award on a dark base with the visitor's words "etched" into it.
// Pick its shape (Gem, Shield, Peak) and it morphs; it leans toward the mouse,
// and a light shine passes across it every few seconds.
function CrystalAward({ name, title, year }) {
  const tilt = useTilt(10)
  const reduceMotion = useReducedMotion()
  const [shapeId, setShapeId] = useState('gem')
  const shape = SHAPES.find((s) => s.id === shapeId)
  const morph = { duration: reduceMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }

  return (
    <div className="order-first mx-auto flex w-full max-w-[15rem] flex-col items-center sm:max-w-[17rem] lg:order-none lg:max-w-[19rem]">
      {/* Shape picker */}
      <div role="group" aria-label="Award shape" className="mb-6 flex rounded-full bg-white/15 p-1 backdrop-blur-md">
        {SHAPES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setShapeId(s.id)}
            aria-pressed={shapeId === s.id}
            className={`relative rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-300 ${
              shapeId === s.id ? 'text-v2-ink' : 'text-white/85 hover:text-white'
            }`}
          >
            {shapeId === s.id && (
              <motion.span
                layoutId="v2-award-shape"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-full bg-white"
              />
            )}
            <span className="relative">{s.label}</span>
          </button>
        ))}
      </div>

      <motion.div
        style={tilt.style}
        onPointerMove={tilt.onPointerMove}
        onPointerLeave={tilt.onPointerLeave}
        className="flex w-full flex-col items-center drop-shadow-[0_30px_30px_rgba(60,35,0,0.45)]"
        role="img"
        aria-label={`Preview of a ${shape.label.toLowerCase()} crystal award: ${name}, ${title}, ${year}`}
      >
        {/* Crystal */}
        <div className="relative h-[18rem] w-full sm:h-[21rem] lg:h-[25rem]">
          <motion.div
            initial={false}
            animate={{ clipPath: toClip(shape.outline) }}
            transition={morph}
            className="absolute inset-0 overflow-hidden bg-linear-to-br from-white/60 via-white/20 to-white/45 backdrop-blur-md"
          >
            {/* Shine */}
            {!reduceMotion && (
              <motion.span
                aria-hidden="true"
                initial={{ x: '-160%' }}
                animate={{ x: '260%' }}
                transition={{ duration: 1.6, ease: 'easeInOut', repeat: Infinity, repeatDelay: 3.2 }}
                className="absolute inset-y-0 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/60 to-transparent"
              />
            )}
            <motion.span aria-hidden="true" style={{ background: tilt.glare }} className="absolute inset-0 opacity-60" />
          </motion.div>

          {/* Cut edges and facets */}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
            <motion.polygon
              initial={false}
              animate={{ points: toPoints(shape.outline) }}
              transition={morph}
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            {shape.facets.map((line, i) => (
              <motion.polyline
                key={`${shape.id}-${i}`}
                points={toPoints(line)}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                fill="none"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          {/* Etched words */}
          <div
            className={`relative flex h-full flex-col items-center justify-center gap-2.5 px-8 text-center transition-[padding] duration-500 ease-luxe ${shape.text}`}
          >
            <span className="text-xl text-white/85" aria-hidden="true">
              ★
            </span>
            <p className="text-[0.6rem] font-semibold tracking-[0.3em] text-white/85 uppercase">Presented to</p>
            <p
              className={`font-v2-display leading-tight font-bold break-words text-white [text-shadow:0_1px_0_rgba(120,80,10,0.35)] ${nameSize(name)}`}
            >
              {name}
            </p>
            <span className="h-px w-14 bg-white/60" />
            <p className="text-sm font-semibold break-words text-white/90 [text-shadow:0_1px_0_rgba(120,80,10,0.3)]">{title}</p>
            <p className="font-v2-display text-xs tracking-widest text-white/75">{year}</p>
          </div>
        </div>

        {/* Base */}
        <div className="h-4 w-[62%] rounded-t-sm bg-linear-to-b from-[#3a2a17] to-[#22180c]" />
        <div className="grid h-12 w-[82%] place-items-center rounded-md bg-linear-to-b from-[#2a1e10] to-[#140e06]">
          <span className="font-v2-display text-[0.6rem] font-semibold tracking-[0.35em] text-v2-gold/80 uppercase">Kalangan</span>
        </div>
      </motion.div>
    </div>
  )
}

export default CrystalAward
