import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FaCheck, FaPlus, FaWhatsapp } from 'react-icons/fa6'
import { whatsappLink } from '../../common/constants/siteInfo'
import { V2_PRODUCTS, formatPrice } from '../constants/productsContent'
import { kitMessage } from '../constants/occasionsContent'
import { useShortlistContext } from '../hooks/shortlistContext'

const byId = Object.fromEntries(V2_PRODUCTS.map((p) => [p.id, p]))

// A number that pops in from above every time it changes
function Pop({ value, className = '' }) {
  return (
    <span className={`relative inline-flex overflow-hidden tabular-nums ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: '-70%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '70%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

// "How many people?" slider → a suggested award kit with a rough estimate.
// The kit can go into the page-wide shortlist or straight to WhatsApp.
function OccasionKit({ occasion, count, onCount }) {
  const shortlist = useShortlistContext()
  const [added, setAdded] = useState(false)
  const { min, max, label } = occasion.slider
  const pct = ((count - min) / (max - min)) * 100

  const lines = occasion
    .kit(count)
    .filter((l) => l.qty > 0)
    .map((l) => ({ ...l, name: l.id ? byId[l.id].name : l.name, product: l.id ? byId[l.id] : null }))
  const estimate = lines.reduce((sum, l) => sum + (l.product ? l.product.price * l.qty : 0), 0)

  // "Added ✓" goes back to the normal button after a moment
  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 2200)
    return () => clearTimeout(t)
  }, [added])

  const addKit = () => {
    shortlist.addMany(lines.filter((l) => l.product).map((l) => ({ id: l.id, qty: l.qty })))
    setAdded(true)
  }

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={`v2-kit-${occasion.id}`} className="text-sm font-semibold">
          {label}
        </label>
        <Pop value={count} className="font-v2-display text-3xl leading-none font-bold text-v2-gold" />
      </div>
      <input
        id={`v2-kit-${occasion.id}`}
        type="range"
        min={min}
        max={max}
        value={count}
        onChange={(e) => onCount(Number(e.target.value))}
        style={{ background: `linear-gradient(to right, #b8862b ${pct}%, #e7e3da ${pct}%)` }}
        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full [&::-moz-range-thumb]:size-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-v2-white [&::-moz-range-thumb]:bg-v2-ink [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-v2-white [&::-webkit-slider-thumb]:bg-v2-ink [&::-webkit-slider-thumb]:shadow-[0_2px_8px_rgba(0,0,0,0.3)] [&::-webkit-slider-thumb]:transition [&::-webkit-slider-thumb]:active:scale-125"
      />

      {/* The suggested kit */}
      <div className="mt-5 rounded-2xl bg-v2-mist p-4">
        <p className="text-[0.7rem] font-semibold tracking-wider text-v2-gold-dark uppercase">Suggested kit</p>
        <ul className="mt-2 space-y-2">
          {lines.map((l) => (
            <li key={l.name} className="flex items-baseline gap-3 text-sm">
              <Pop value={l.qty} className="w-9 shrink-0 justify-end font-v2-display text-base font-bold" />
              <span>
                <span className="font-semibold">× {l.name}</span> <span className="text-v2-muted">{l.note}</span>
              </span>
            </li>
          ))}
        </ul>
        {estimate > 0 && (
          <p className="mt-3 border-t border-v2-line pt-3 text-sm text-v2-muted">
            Kit estimate: <span className="font-semibold text-v2-ink">from {formatPrice(estimate)}*</span>
          </p>
        )}
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={addKit}
          className={`inline-flex h-11 items-center justify-center gap-2 rounded-full border text-sm font-semibold transition ${
            added ? 'border-v2-gold bg-v2-champagne text-v2-gold-dark' : 'border-v2-ink/15 hover:border-v2-ink'
          }`}
        >
          {added ? <FaCheck className="size-3.5" /> : <FaPlus className="size-3" />}
          {added ? 'Added to shortlist' : 'Add kit to shortlist'}
        </button>
        <a
          href={whatsappLink(kitMessage(occasion, count, lines))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-v2-ink text-sm font-semibold text-v2-white transition hover:bg-v2-gold"
        >
          <FaWhatsapp className="size-4" />
          Ask about this kit
        </a>
      </div>
    </div>
  )
}

export default OccasionKit
