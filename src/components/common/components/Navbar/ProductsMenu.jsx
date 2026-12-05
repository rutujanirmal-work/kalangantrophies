import { Link } from 'react-router'
import { motion } from 'motion/react'
import { FaArrowRight } from 'react-icons/fa6'
import { PRODUCT_GROUPS } from '../../constants/productCategories'
import { QUOTE_PATH } from '../../constants/navigation'
import { dropdown, fadeUp, stagger } from '../../animations/variants'
import Button from '../Button'

// Full-width mega menu for "Products".
function ProductsMenu({ onNavigate }) {
  return (
    <motion.div
      variants={dropdown}
      initial="hidden"
      animate="show"
      exit="exit"
      className="absolute inset-x-0 top-full border-y border-noir-800 bg-noir-950 shadow-2xl"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-10 lg:grid-cols-[1fr_1fr_1fr_300px] lg:px-10">
        {PRODUCT_GROUPS.map((group) => (
          <motion.div key={group.title} variants={stagger(0.04, 0.05)} initial="hidden" animate="show">
            <p className="label mb-4 flex items-center gap-2 text-gold-500">
              {group.title}
              {group.titleMarathi && (
                <span lang="mr" className="text-sm text-noir-300">
                  {group.titleMarathi}
                </span>
              )}
            </p>
            <ul className="space-y-1">
              {group.categories.map((category) => (
                <motion.li key={category.slug} variants={fadeUp}>
                  <Link
                    to={`/products/${category.slug}`}
                    onClick={onNavigate}
                    className="group -mx-3 flex items-start justify-between gap-3 rounded-xl px-3 py-2.5 transition duration-300 hover:bg-noir-900"
                  >
                    <span>
                      <span className="block text-sm font-semibold text-ivory-50 transition group-hover:text-gold-300">
                        {category.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-noir-300">{category.blurb}</span>
                    </span>
                    <FaArrowRight className="mt-1 size-3 shrink-0 -translate-x-2 text-gold-500 opacity-0 transition duration-300 ease-luxe group-hover:translate-x-0 group-hover:opacity-100" />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}

        {/* Featured card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="grain border-hairline bg-spotlight relative flex flex-col justify-between overflow-hidden rounded-3xl bg-noir-900 p-7"
        >
          <div>
            <p className="label text-gold-500">Custom design</p>
            <h3 className="mt-4 text-2xl leading-snug text-ivory-50">
              Your logo. Your colours. <span className="text-gold-gradient italic">Our craft.</span>
            </h3>
            <p className="mt-3 text-sm text-noir-300">
              Share your idea and we help plan the design before anything goes into production.
            </p>
          </div>
          <Button to={QUOTE_PATH} size="sm" onClick={onNavigate} className="mt-6 self-start">
            Start your design <FaArrowRight className="size-3" />
          </Button>
        </motion.div>
      </div>

      <div className="border-t border-noir-800">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 text-sm lg:px-10">
          <Link
            to="/products"
            onClick={onNavigate}
            className="group inline-flex items-center gap-2 font-semibold text-gold-300"
          >
            View all products
            <FaArrowRight className="size-3 transition group-hover:translate-x-1" />
          </Link>
          <Link
            to="/occasions"
            onClick={onNavigate}
            className="group inline-flex items-center gap-2 text-noir-300 transition hover:text-ivory-50"
          >
            Not sure what to choose? Shop by occasion
            <FaArrowRight className="size-3 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductsMenu
