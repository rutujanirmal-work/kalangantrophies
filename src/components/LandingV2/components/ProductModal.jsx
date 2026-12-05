import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { FaCheck, FaMinus, FaPlus, FaWhatsapp, FaXmark } from 'react-icons/fa6'
import { EASE_LUXE } from '../../common/animations/variants'
import { whatsappLink } from '../../common/constants/siteInfo'
import { CATEGORY_LABEL, askMessage, formatPrice } from '../constants/productsContent'
import ZoomLens from './ZoomLens'

const QUICK_QTY = [1, 10, 25, 50, 100]
const isMarathi = (text) => /[ऀ-ॿ]/.test(text)

// Detail view: the card's photo grows into it (shared layoutId). Zoom lens on the photo,
// a quantity picker, and buttons to shortlist or ask on WhatsApp right away.
function ProductModal({ product, shortlistQty, inShortlist, onAdd, onRemove, onClose }) {
  const [qty, setQty] = useState(shortlistQty ?? 10)
  const closeRef = useRef(null)

  // Esc closes, the page behind does not scroll, focus starts on the close button
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    const html = document.documentElement
    const before = html.style.overflow
    html.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus({ preventScroll: true })
    return () => {
      html.style.overflow = before
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const setSafe = (n) => setQty(Math.min(9999, Math.max(1, Number.isFinite(n) ? Math.round(n) : 1)))

  return (
    <div className="fixed inset-0 z-[60] grid place-items-end sm:place-items-center sm:p-6">
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="absolute inset-0 bg-v2-ink/45 backdrop-blur-sm"
      />

      <div role="dialog" aria-modal="true" aria-labelledby="v2-product-title" className="relative w-full max-w-5xl">
        {/* White panel fades in on its own, so the photo can fly in from the card above it */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1, transition: { duration: 0.4, ease: EASE_LUXE } }}
          exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.25 } }}
          className="absolute inset-0 rounded-t-[2rem] bg-v2-white shadow-v2-float sm:rounded-[2rem]"
        />
        {/* Close: always in the top corner, also on phones where the photo comes first */}
        <motion.button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1, transition: { delay: 0.2 } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
          className="absolute top-5 right-5 z-10 grid size-10 place-items-center rounded-full bg-v2-white/90 shadow-sm backdrop-blur-md transition-colors hover:bg-v2-ink hover:text-v2-white md:top-7 md:right-7 md:bg-v2-mist"
        >
          <FaXmark className="size-4" />
        </motion.button>
        {/* layoutScroll: keeps the flying photo in the right place if this panel scrolls */}
        <motion.div layoutScroll className="relative block max-h-[92svh] overflow-y-auto p-3 md:grid md:grid-cols-[1.05fr_1fr]">
        <motion.div
          layoutId={`v2-product-img-${product.id}`}
          className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-[#efe4d6]"
        >
          <ZoomLens src={product.image} alt={product.name} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE_LUXE, delay: 0.15 } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          className="flex flex-col p-4 sm:p-6 md:p-8"
        >
          <p className="pr-12 text-xs font-semibold tracking-wider text-v2-gold uppercase">{CATEGORY_LABEL[product.category]}</p>
          <h3 id="v2-product-title" className="mt-2 pr-12 text-3xl font-bold sm:text-4xl">
            {product.name}
          </h3>
          <p className="mt-3 leading-relaxed text-v2-muted">{product.blurb}</p>

          {/* Quick facts */}
          <dl className="mt-5 grid grid-cols-2 gap-2">
            {[
              ['From*', `${formatPrice(product.price)} / ${product.unit}`],
              ['Ready in*', product.readyIn],
              ['Size', product.size],
              ['Material', product.material],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-v2-line px-3 py-2.5">
                <dt className="text-[0.65rem] font-semibold tracking-wider text-v2-muted uppercase">{label}</dt>
                <dd className="mt-0.5 text-sm leading-snug font-semibold">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 rounded-2xl bg-v2-champagne p-4">
            <p className="text-[0.7rem] font-semibold tracking-wider text-v2-gold-dark uppercase">Engraved on this sample</p>
            <p lang={isMarathi(product.sample) ? 'mr' : undefined} className="mt-1 font-medium">
              {product.sample}
            </p>
            <p className="mt-1 text-xs text-v2-muted">Yours will carry your own names, titles and logo.</p>
          </div>

          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Good for">
            {product.goodFor.map((g) => (
              <li key={g} className="rounded-full border border-v2-line px-3 py-1 text-sm">
                {g}
              </li>
            ))}
          </ul>

          {/* Quantity */}
          <div className="mt-6 border-t border-v2-line pt-5">
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="v2-qty" className="font-semibold">
                How many?
              </label>
              <div className="flex items-center rounded-full border border-v2-line p-1">
                <button type="button" onClick={() => setSafe(qty - 1)} aria-label="One less" className="grid size-9 place-items-center rounded-full hover:bg-v2-mist">
                  <FaMinus className="size-3" />
                </button>
                <input
                  id="v2-qty"
                  inputMode="numeric"
                  value={qty}
                  onChange={(e) => setSafe(parseInt(e.target.value.replace(/\D/g, '') || '1', 10))}
                  className="w-14 bg-transparent text-center font-v2-display text-lg font-bold tabular-nums outline-none"
                />
                <button type="button" onClick={() => setSafe(qty + 1)} aria-label="One more" className="grid size-9 place-items-center rounded-full hover:bg-v2-mist">
                  <FaPlus className="size-3" />
                </button>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {QUICK_QTY.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setQty(n)}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-semibold tabular-nums transition ${
                    qty === n ? 'bg-v2-ink text-v2-white' : 'bg-v2-mist hover:bg-v2-line'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-4 text-sm text-v2-muted">
            Estimate for {qty}: <span className="font-semibold text-v2-ink">from {formatPrice(product.price * qty)}</span>
            <span className="text-xs"> · final quote on WhatsApp</span>
          </p>

          <div className="mt-6 grid gap-2 sm:grid-cols-2 md:mt-auto md:pt-6">
            <button
              type="button"
              onClick={() => onAdd(product.id, qty)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-v2-ink/15 font-semibold transition hover:border-v2-ink"
            >
              {inShortlist ? <FaCheck className="size-3.5 text-v2-gold" /> : <FaPlus className="size-3.5" />}
              {inShortlist ? (shortlistQty === qty ? 'In your shortlist' : 'Update shortlist') : 'Add to shortlist'}
            </button>
            <a
              href={whatsappLink(askMessage(product, qty))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-v2-gold font-semibold text-v2-white transition hover:bg-v2-gold-dark"
            >
              <FaWhatsapp className="size-4" />
              Ask for {qty}
            </a>
          </div>
          {inShortlist && (
            <button type="button" onClick={() => onRemove(product.id)} className="mt-3 self-center text-sm text-v2-muted underline-offset-4 hover:underline">
              Remove from shortlist
            </button>
          )}
        </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default ProductModal
