import { AnimatePresence, motion } from 'motion/react'
import { FaArrowRight, FaBolt, FaCheck, FaPlus } from 'react-icons/fa6'
import { CATEGORY_LABEL, formatPrice } from '../constants/productsContent'
import { useTilt } from '../hooks/useTilt'

// A compact product card: photo (with ready-time chip and shortlist button), then
// category, name, size and material, and the starting price.
// Leans toward the mouse with a light glare; click opens the detail view.
function ProductCard({ product, shortlisted, onOpen, onToggle }) {
  const tilt = useTilt(6)

  const open = () => {
    tilt.reset()
    onOpen(product.id)
  }

  return (
    <motion.div
      style={tilt.style}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      className="group relative h-full rounded-[1.4rem] bg-v2-white p-1.5 shadow-[0_1px_0_rgba(0,0,0,0.04)] transition-shadow duration-500 hover:shadow-v2-card sm:p-2"
    >
      <button type="button" onClick={open} className="flex h-full w-full flex-col text-left" aria-label={`Open ${product.name}`}>
        <motion.div
          layoutId={`v2-product-img-${product.id}`}
          className="relative aspect-square w-full overflow-hidden rounded-[1.1rem] bg-[#efe4d6]"
        >
          <img
            src={product.image}
            alt={product.name}
            width="1100"
            height="1100"
            loading="lazy"
            className="size-full object-cover transition duration-700 ease-luxe group-hover:scale-105"
          />
          {/* Glare that follows the mouse */}
          <motion.span
            aria-hidden="true"
            style={{ background: tilt.glare }}
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-100"
          />
          <span className="absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-full whitespace-nowrap bg-v2-white/90 px-2.5 py-1 text-[0.68rem] font-semibold backdrop-blur-md">
            <FaBolt className="size-2.5 text-v2-gold" />
            <span className="hidden sm:inline">Ready in</span> {product.readyIn}
          </span>
        </motion.div>

        <div className="flex flex-1 flex-col px-1.5 pt-3 pb-1.5 sm:px-2">
          <p className="text-[0.65rem] font-semibold tracking-wider text-v2-gold uppercase">{CATEGORY_LABEL[product.category]}</p>
          <h3 className="mt-0.5 text-[0.95rem] leading-snug font-bold sm:text-base">{product.name}</h3>
          <p className="mt-1 text-xs leading-snug text-v2-muted">
            {product.size} · {product.material}
          </p>

          <div className="mt-auto flex items-end justify-between gap-2 pt-3">
            <p className="leading-none whitespace-nowrap">
              <span className="block text-[0.65rem] text-v2-muted">From</span>
              <span className="font-v2-display text-base font-bold tabular-nums sm:text-lg">{formatPrice(product.price)}</span>
              <span className="text-[0.7rem] text-v2-muted"> / {product.unit}</span>
            </p>
            <span className="hidden size-8 shrink-0 place-items-center rounded-full border border-v2-line transition duration-300 group-hover:border-v2-ink group-hover:bg-v2-ink group-hover:text-v2-white sm:grid">
              <FaArrowRight className="size-2.5 -rotate-45 transition duration-300 group-hover:rotate-0" />
            </span>
          </div>
        </div>
      </button>

      {/* Shortlist toggle */}
      <motion.button
        type="button"
        onClick={() => onToggle(product.id)}
        whileTap={{ scale: 0.85 }}
        aria-pressed={shortlisted}
        aria-label={shortlisted ? `Remove ${product.name} from shortlist` : `Add ${product.name} to shortlist`}
        className={`absolute top-3.5 right-3.5 grid size-8 place-items-center rounded-full shadow-sm backdrop-blur-md transition-colors duration-300 sm:top-4 sm:right-4 sm:size-9 ${
          shortlisted ? 'bg-v2-gold text-v2-white' : 'bg-v2-white/85 text-v2-ink hover:bg-v2-white'
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={shortlisted ? 'on' : 'off'}
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 90 }}
            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
          >
            {shortlisted ? <FaCheck className="size-3" /> : <FaPlus className="size-3" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </motion.div>
  )
}

export default ProductCard
