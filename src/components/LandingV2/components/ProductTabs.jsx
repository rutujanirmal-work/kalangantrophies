import { motion } from 'motion/react'
import { PRODUCT_TABS } from '../constants/productsContent'

// Filter tabs: the dark pill slides to the chosen tab. Each tab shows how many pieces it has.
function ProductTabs({ active, counts, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Product types"
      className="-mx-6 flex gap-1 overflow-x-auto px-6 [scrollbar-width:none] sm:mx-0 sm:inline-flex sm:rounded-full sm:border sm:border-v2-line sm:bg-v2-white sm:p-1.5 sm:px-1.5"
    >
      {PRODUCT_TABS.map((tab) => {
        const selected = tab.id === active
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={selected}
            onClick={() => onChange(tab.id)}
            className={`relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-300 ${
              selected ? 'text-v2-white' : 'text-v2-ink/70 hover:text-v2-ink'
            }`}
          >
            {selected && (
              <motion.span
                layoutId="v2-product-tab"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-full bg-v2-ink"
              />
            )}
            <span className="relative">{tab.label}</span>
            <span
              className={`relative grid min-w-5 place-items-center rounded-full px-1.5 text-[0.7rem] tabular-nums transition-colors duration-300 ${
                selected ? 'bg-v2-gold text-v2-white' : 'bg-v2-mist text-v2-muted'
              }`}
            >
              {counts[tab.id]}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export default ProductTabs
