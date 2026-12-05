import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FaMagnifyingGlassPlus } from 'react-icons/fa6'

const ZOOM = 2.6
const LENS = 170

// A round magnifier that follows the mouse (or a finger drag) over the photo,
// so visitors can read the engraving up close.
function ZoomLens({ src, alt }) {
  const [lens, setLens] = useState(null) // { x, y, w, h } in px inside the photo

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = Math.min(Math.max(e.clientX - r.left, 0), r.width)
    const y = Math.min(Math.max(e.clientY - r.top, 0), r.height)
    setLens({ x, y, w: r.width, h: r.height })
  }

  return (
    <div
      onPointerMove={move}
      onPointerDown={move}
      onPointerLeave={() => setLens(null)}
      onPointerUp={(e) => e.pointerType !== 'mouse' && setLens(null)}
      className="relative size-full cursor-zoom-in touch-none select-none"
    >
      <img src={src} alt={alt} draggable="false" className="size-full object-cover" />

      <AnimatePresence>
        {lens && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute rounded-full border-4 border-v2-white shadow-[0_20px_50px_-10px_rgba(0,0,0,0.45)]"
            style={{
              width: LENS,
              height: LENS,
              left: lens.x - LENS / 2,
              top: lens.y - LENS / 2,
              backgroundImage: `url(${src})`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: `${lens.w * ZOOM}px ${lens.h * ZOOM}px`,
              backgroundPosition: `${-(lens.x * ZOOM - LENS / 2)}px ${-(lens.y * ZOOM - LENS / 2)}px`,
            }}
          />
        )}
      </AnimatePresence>

      {/* Hint, hidden while zooming */}
      <span
        className={`pointer-events-none absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-v2-ink/80 px-4 py-2 text-xs font-semibold whitespace-nowrap text-v2-white backdrop-blur-md transition-opacity duration-300 ${
          lens ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <FaMagnifyingGlassPlus className="size-3.5 text-v2-gold" />
        Hover or drag to zoom into the engraving
      </span>
    </div>
  )
}

export default ZoomLens
