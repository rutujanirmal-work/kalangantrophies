import { Link } from 'react-router'
import { motion } from 'motion/react'
import { FaArrowRight } from 'react-icons/fa6'
import { MORE_CATEGORIES, SHOWCASE_HEADING } from '../constants/categoryShowcase'
import { followPointer, spotlightClass, tileReveal } from '../constants/tileEffects'

// Last tile of the grid: the categories that have no photo tile, plus "View all".
function MoreCategoriesTile() {
  return (
    <motion.li variants={tileReveal} className="relative lg:col-span-3">
      <Link
        to="/products"
        onPointerMove={followPointer}
        className="grain group relative flex size-full flex-col justify-between gap-4 overflow-hidden rounded-3xl bg-noir-900 p-4 shadow-card sm:p-6 lg:flex-row lg:items-end lg:p-8"
      >
        <span className="bg-spotlight absolute inset-0 opacity-60" />
        <span className={spotlightClass} />

        <span className="relative">
          <span className="block font-display text-4xl leading-none text-gold-300 sm:text-6xl">
            +{MORE_CATEGORIES.length}
          </span>
          <span className="mt-2 block text-sm text-ivory-100/80 sm:text-base">more categories</span>
          {/* Names of the remaining categories (desktop only, there's no room on phones) */}
          <span className="mt-5 hidden max-w-xl flex-wrap gap-2 lg:flex">
            {MORE_CATEGORIES.map((category) => (
              <span key={category.slug} className="border-hairline rounded-full px-3 py-1 text-xs text-noir-300">
                {category.name}
              </span>
            ))}
          </span>
        </span>

        <span className="relative inline-flex shrink-0 items-center gap-3 text-sm font-semibold whitespace-nowrap text-gold-300">
          <span className="hidden sm:inline">{SHOWCASE_HEADING.viewAll}</span>
          <span className="sm:hidden">View all</span>
          <span className="grid size-9 place-items-center rounded-full bg-gold-500 text-noir-950 transition duration-500 ease-luxe group-hover:translate-x-1 sm:size-11">
            <FaArrowRight className="size-3.5" />
          </span>
        </span>
      </Link>
    </motion.li>
  )
}

export default MoreCategoriesTile
