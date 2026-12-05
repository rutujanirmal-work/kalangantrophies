import { AnimatePresence, motion } from 'motion/react'
import { FaCheck, FaMagnifyingGlass, FaPlus, FaWhatsapp } from 'react-icons/fa6'
import { whatsappLink } from '../../common/constants/siteInfo'
import { PRODUCTS_GUIDE, V2_PRODUCTS, shortlistMessage } from '../constants/productsContent'

const byId = Object.fromEntries(V2_PRODUCTS.map((p) => [p.id, p]))
const ICONS = [FaMagnifyingGlass, FaPlus, FaWhatsapp]

// Sits beside the Products heading: three steps (open → shortlist → send) that tick off
// as the visitor actually does them, with a live count of the shortlist and a send button.
function ProductsGuide({ opened, items: all }) {
  const items = all.filter((i) => byId[i.id])
  const count = items.length
  const done = [opened, count > 0, false]
  const reached = done.filter(Boolean).length // how far the gold line fills

  return (
    <div className="w-full rounded-[2rem] bg-v2-white p-6 shadow-v2-card sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-semibold tracking-wider text-v2-gold uppercase">{PRODUCTS_GUIDE.label}</p>
        <motion.span
          key={count}
          initial={{ scale: 1.3 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          className={`rounded-full px-3 py-1 text-xs font-semibold tabular-nums ${count ? 'bg-v2-gold text-v2-white' : 'bg-v2-mist text-v2-muted'}`}
        >
          {PRODUCTS_GUIDE.count(count)}
        </motion.span>
      </div>

      <ol className="relative mt-5 space-y-4">
        {/* Line that fills as steps are done */}
        <span aria-hidden="true" className="absolute top-4 bottom-4 left-[1.05rem] w-0.5 rounded-full bg-v2-line" />
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ scaleY: reached / (PRODUCTS_GUIDE.steps.length - 1) }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-4 bottom-4 left-[1.05rem] w-0.5 origin-top rounded-full bg-v2-gold"
        />

        {PRODUCTS_GUIDE.steps.map((step, i) => {
          const Icon = ICONS[i]
          const ok = done[i]
          const live = i === 2 && count > 0
          return (
            <li key={step.title} className="relative flex items-center gap-4">
              <span
                className={`relative grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-500 ${
                  ok || live ? 'bg-v2-gold text-v2-white' : 'bg-v2-mist text-v2-ink/60'
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={ok ? 'ok' : 'icon'}
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                  >
                    {ok ? <FaCheck className="size-3.5" /> : <Icon className="size-3.5" />}
                  </motion.span>
                </AnimatePresence>
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{step.title}</p>
                <p className="text-sm text-v2-muted">{step.text}</p>
              </div>
              {i === 2 && (
                <a
                  href={count ? whatsappLink(shortlistMessage(items.map(({ id, qty }) => ({ product: byId[id], qty })))) : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={!count}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition duration-300 ${
                    count ? 'bg-v2-ink text-v2-white hover:bg-v2-gold' : 'pointer-events-none bg-v2-mist text-v2-muted/60'
                  }`}
                >
                  {PRODUCTS_GUIDE.send}
                </a>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export default ProductsGuide
