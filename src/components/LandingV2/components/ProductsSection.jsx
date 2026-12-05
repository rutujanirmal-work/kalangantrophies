import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { EASE_LUXE } from '../../common/animations/variants'
import { PRICE_NOTE, PRODUCT_TABS, V2_PRODUCTS, V2_PRODUCTS_HEADING } from '../constants/productsContent'
import { useShortlistContext } from '../hooks/shortlistContext'
import ProductTabs from './ProductTabs'
import ProductCard from './ProductCard'
import CustomDesignCard from './CustomDesignCard'
import ProductsGuide from './ProductsGuide'
import ProductModal from './ProductModal'

const byId = Object.fromEntries(V2_PRODUCTS.map((p) => [p.id, p]))
const counts = Object.fromEntries(
  PRODUCT_TABS.map((t) => [t.id, t.id === 'all' ? V2_PRODUCTS.length : V2_PRODUCTS.filter((p) => p.category === t.id).length]),
)

// Version 2, section 3: a product catalogue you can play with.
// Filter tabs reshuffle the grid, cards tilt toward the mouse, + shortlists a piece,
// opening a piece flies its photo into a detail view with a zoom lens and quantity picker,
// and the shortlist tray sends everything on WhatsApp in one message.
function ProductsSection() {
  const [tab, setTab] = useState('all')
  const [openId, setOpenId] = useState(null)
  const [opened, setOpened] = useState(false) // has the visitor opened any piece yet
  const shortlist = useShortlistContext()

  const visible = useMemo(() => (tab === 'all' ? V2_PRODUCTS : V2_PRODUCTS.filter((p) => p.category === tab)), [tab])
  const openProduct = openId ? byId[openId] : null
  const openEntry = shortlist.items.find((i) => i.id === openId)
  const close = useCallback(() => setOpenId(null), [])
  const openPiece = useCallback((id) => {
    setOpenId(id)
    setOpened(true)
  }, [])

  return (
    <section id="products" aria-labelledby="v2-products-title" className="scroll-mt-24 bg-v2-mist py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-sm font-semibold tracking-wider text-v2-gold uppercase">
              <span className="h-px w-8 bg-v2-gold" />
              {V2_PRODUCTS_HEADING.eyebrow}
            </p>
            <h2 id="v2-products-title" className="mt-5 text-4xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl">
              {V2_PRODUCTS_HEADING.title} <span className="text-v2-gold italic">{V2_PRODUCTS_HEADING.highlight}</span>
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-pretty text-v2-muted sm:text-lg">{V2_PRODUCTS_HEADING.text}</p>
          </div>
          <ProductsGuide opened={opened} items={shortlist.items} />
        </div>

        <div className="mt-10 lg:mt-14">
          <ProductTabs active={tab} counts={counts} onChange={setTab} />
        </div>

        <LayoutGroup>
          <motion.ul layout className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((product) => (
                <motion.li
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: EASE_LUXE }}
                >
                  <ProductCard
                    product={product}
                    shortlisted={shortlist.has(product.id)}
                    onOpen={openPiece}
                    onToggle={shortlist.toggle}
                  />
                </motion.li>
              ))}
              <motion.li key="custom" layout transition={{ duration: 0.5, ease: EASE_LUXE }} className="col-span-2 md:col-span-1 lg:col-span-4">
                <CustomDesignCard />
              </motion.li>
            </AnimatePresence>
          </motion.ul>
          <p className="mt-5 text-xs text-v2-muted">* {PRICE_NOTE}</p>

          <AnimatePresence>
            {openProduct && (
              <ProductModal
                key={openProduct.id}
                product={openProduct}
                inShortlist={Boolean(openEntry)}
                shortlistQty={openEntry?.qty}
                onAdd={shortlist.add}
                onRemove={shortlist.remove}
                onClose={close}
              />
            )}
          </AnimatePresence>
        </LayoutGroup>
      </div>

    </section>
  )
}

export default ProductsSection
