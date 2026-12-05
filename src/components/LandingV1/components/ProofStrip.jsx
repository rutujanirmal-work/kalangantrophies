import { Link } from 'react-router'
import { motion } from 'motion/react'
import { FaStar } from 'react-icons/fa6'
import CountUp from '../../common/animations/CountUp'
import Marquee from '../../common/animations/Marquee'
import { EASE_LUXE, fadeUp, stagger } from '../../common/animations/variants'
import { ALL_CATEGORIES } from '../../common/constants/productCategories'
import { PROOF_ARIA_LABEL, PROOF_STATS } from '../constants/proofContent'

const goldLine = 'h-px bg-linear-to-r from-transparent via-gold-500/40 to-transparent'

function StatValue({ stat }) {
  return (
    <>
      <CountUp to={stat.to} decimals={stat.decimals} />
      {stat.suffix && <span className="text-gold-500">{stat.suffix}</span>}
      {stat.star && <FaStar aria-hidden="true" className="ml-1 inline size-[0.45em] -translate-y-[0.6em] text-gold-500" />}
    </>
  )
}

// Trust band under the hero: count-up stats + a slow strip of product types.
function ProofStrip() {
  return (
    <section aria-label={PROOF_ARIA_LABEL} className="relative bg-noir-950">
      <div className={goldLine} />

      <motion.ul
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="mx-auto grid max-w-7xl grid-cols-2 px-6 lg:grid-cols-4 lg:px-10"
      >
        {PROOF_STATS.map((stat, i) => (
          <motion.li
            key={stat.label}
            variants={fadeUp}
            className={`relative px-4 py-10 text-center lg:py-14 ${i >= 2 ? 'border-t border-noir-800 lg:border-t-0' : ''}`}
          >
            {/* Gold divider that grows in (left of every column except the first in its row) */}
            {i > 0 && (
              <motion.span
                aria-hidden="true"
                variants={{
                  hidden: { scaleY: 0 },
                  show: { scaleY: 1, transition: { duration: 0.9, ease: EASE_LUXE } },
                }}
                className={`absolute inset-y-8 left-0 w-px origin-top bg-linear-to-b from-transparent via-gold-500/40 to-transparent ${
                  i === 2 ? 'hidden lg:block' : ''
                }`}
              />
            )}
            {/* Fixed-height value row so every label lines up */}
            <p className="flex h-10 items-end justify-center font-display text-4xl leading-none font-semibold whitespace-nowrap text-ivory-50 sm:h-12 sm:text-5xl lg:h-15 lg:text-6xl">
              <span>
                <StatValue stat={stat} />
              </span>
            </p>
            <p className="label mt-4 text-[0.65rem] text-noir-300 sm:text-xs">{stat.label}</p>
          </motion.li>
        ))}
      </motion.ul>

      <div className="border-t border-noir-800 py-5">
        <Marquee speed={35}>
          {ALL_CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              to={`/products/${category.slug}`}
              className="group flex items-center gap-6 px-3 font-display text-lg whitespace-nowrap text-noir-300 italic transition duration-500 ease-luxe hover:text-gold-300 sm:text-xl"
            >
              {category.name}
              <span aria-hidden="true" className="text-sm text-gold-500 not-italic transition group-hover:rotate-90">
                ✦
              </span>
            </Link>
          ))}
        </Marquee>
      </div>

      <div className={goldLine} />
    </section>
  )
}

export default ProofStrip
