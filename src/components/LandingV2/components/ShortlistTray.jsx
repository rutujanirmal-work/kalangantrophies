import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FaChevronUp, FaWhatsapp, FaXmark } from 'react-icons/fa6'
import { EASE_LUXE } from '../../common/animations/variants'
import { whatsappLink } from '../../common/constants/siteInfo'
import { shortlistMessage } from '../constants/productsContent'

// Floating bar at the bottom once something is shortlisted: stacked thumbnails, a count
// that bumps on every change, an expandable list, and "Send on WhatsApp".
function ShortlistTray({ items, onRemove, onClear }) {
  const [open, setOpen] = useState(false)
  const count = items.length
  const showList = open && count > 0

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
      <AnimatePresence>
        {count > 0 && (
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="pointer-events-auto relative w-full max-w-md"
          >
            {/* Expanded list */}
            <AnimatePresence>
              {showList && (
                <motion.ul
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: EASE_LUXE }}
                  className="absolute inset-x-0 bottom-full mb-3 max-h-72 origin-bottom overflow-y-auto rounded-3xl border border-v2-line bg-v2-white p-2 shadow-v2-float"
                >
                  <AnimatePresence initial={false}>
                    {items.map(({ product, qty }) => (
                      <motion.li
                        key={product.id}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="flex items-center gap-3 rounded-2xl p-2 hover:bg-v2-mist">
                          <img src={product.image} alt="" className="size-11 rounded-xl object-cover" />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold">{product.name}</p>
                            <p className="text-xs text-v2-muted">{qty ? `Quantity: ${qty}` : 'Quantity: to discuss'}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="grid size-8 place-items-center rounded-full text-v2-muted hover:bg-v2-white hover:text-v2-ink"
                          >
                            <FaXmark className="size-3.5" />
                          </button>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </motion.ul>
              )}
            </AnimatePresence>

            {/* The bar */}
            <div className="flex items-center gap-3 rounded-full bg-v2-ink p-2 pl-3 text-v2-white shadow-v2-float">
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={showList}
                className="flex min-w-0 flex-1 items-center gap-3 text-left"
              >
                <span className="flex">
                  <AnimatePresence initial={false}>
                    {items.slice(-3).map(({ product }, i) => (
                      <motion.img
                        key={product.id}
                        layout
                        src={product.image}
                        alt=""
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                        className={`size-10 rounded-full border-2 border-v2-ink object-cover ${i ? '-ml-4' : ''}`}
                      />
                    ))}
                  </AnimatePresence>
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5 text-sm font-semibold">
                    <motion.span
                      key={count}
                      initial={{ scale: 1.6, color: '#b8862b' }}
                      animate={{ scale: 1, color: '#ffffff' }}
                      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                      className="inline-block tabular-nums"
                    >
                      {count}
                    </motion.span>
                    in your shortlist
                    <FaChevronUp className={`size-2.5 transition duration-300 ${showList ? 'rotate-180' : ''}`} />
                  </span>
                  <span className="block truncate text-xs text-v2-white/55">Tap to {showList ? 'hide' : 'see'} the list</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  onClear()
                }}
                aria-label="Clear shortlist"
                className="hidden size-10 shrink-0 place-items-center rounded-full text-v2-white/60 hover:bg-v2-white/10 hover:text-v2-white min-[400px]:grid"
              >
                <FaXmark className="size-4" />
              </button>
              <a
                href={whatsappLink(shortlistMessage(items))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-v2-gold px-4 text-sm font-semibold transition hover:bg-v2-gold-dark"
              >
                <FaWhatsapp className="size-4" />
                Send
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ShortlistTray
