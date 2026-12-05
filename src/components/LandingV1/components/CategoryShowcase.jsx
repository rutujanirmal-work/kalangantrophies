import { motion } from 'motion/react'
import { FaArrowRight } from 'react-icons/fa6'
import Button from '../../common/components/Button'
import { fadeUp, stagger } from '../../common/animations/variants'
import { SHOWCASE_HEADING, SHOWCASE_TILES } from '../constants/categoryShowcase'
import CategoryTile from './CategoryTile'
import MoreCategoriesTile from './MoreCategoriesTile'

// "Shop by category": a bento grid of the main collections on a light ivory stage.
// Grid: 2 columns on phones/tablets, 4 on desktop. Row heights are fixed so the
// tiles stay close to square and the engraved text on each photo stays visible.
function CategoryShowcase() {
  return (
    <section aria-labelledby="collections-title" className="bg-ivory-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <motion.p variants={fadeUp} className="label flex items-center gap-3 text-gold-700">
              <span className="h-px w-8 bg-gold-500" />
              {SHOWCASE_HEADING.label}
            </motion.p>
            <motion.h2
              id="collections-title"
              variants={fadeUp}
              className="mt-4 max-w-xl text-4xl leading-[1.05] font-medium text-ink-900 sm:text-5xl lg:text-6xl"
            >
              {SHOWCASE_HEADING.title} <em className="text-gold-700">{SHOWCASE_HEADING.highlight}</em>
            </motion.h2>
          </div>
          <motion.div variants={fadeUp} className="max-w-sm">
            <p className="text-sm leading-relaxed text-ink-600 sm:text-base">{SHOWCASE_HEADING.intro}</p>
            <Button to="/products" variant="dark" size="sm" className="mt-5">
              {SHOWCASE_HEADING.viewAll}
              <FaArrowRight className="size-3" />
            </Button>
          </motion.div>
        </motion.div>

        <motion.ul
          variants={stagger(0.09)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid grid-flow-row-dense auto-rows-[11rem] grid-cols-2 gap-3 sm:mt-16 sm:auto-rows-[15rem] sm:gap-4 md:auto-rows-[18rem] lg:auto-rows-[15rem] lg:grid-cols-4 xl:auto-rows-[18rem]"
        >
          {SHOWCASE_TILES.map((tile, i) => (
            <CategoryTile key={tile.slug} tile={tile} index={i} />
          ))}
          <MoreCategoriesTile />
        </motion.ul>
      </div>
    </section>
  )
}

export default CategoryShowcase
