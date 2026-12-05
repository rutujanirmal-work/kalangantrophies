import { Link } from 'react-router'
import { motion } from 'motion/react'
import { FaArrowRight } from 'react-icons/fa6'
import { fadeUp, stagger } from '../../common/animations/variants'
import { OCCASION_HEADING } from '../constants/occasionShowcase'

// Text of an open occasion panel (desktop) or card (phone).
// It's a motion element: the parent decides when it animates in.
function OccasionDetails({ occasion, index, className = '', ...motionProps }) {
  const Icon = occasion.icon
  return (
    <motion.div variants={stagger(0.08, 0.15)} className={className} {...motionProps}>
      <motion.p variants={fadeUp} className="flex items-center gap-3 text-gold-300">
        <span className="grid size-10 place-items-center rounded-full border border-gold-500/40 bg-noir-950/40 backdrop-blur-sm">
          <Icon className="size-4" />
        </span>
        <span className="label text-[0.65rem]">{String(index + 1).padStart(2, '0')} / Occasion</span>
      </motion.p>

      <motion.h3 variants={fadeUp} className="mt-4 text-3xl leading-tight text-ivory-50 sm:text-4xl">
        {occasion.name}
        {occasion.nameMarathi && (
          <span lang="mr" className="ml-3 text-2xl text-gold-300">
            {occasion.nameMarathi}
          </span>
        )}
      </motion.h3>

      <motion.p variants={fadeUp} className="mt-3 max-w-md text-sm leading-relaxed text-ivory-100/80 sm:text-base">
        {occasion.description}
      </motion.p>

      <motion.div variants={fadeUp} className="mt-5">
        <p className="label text-[0.6rem] text-noir-300">{OCCASION_HEADING.picksLabel}</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {occasion.picks.map((pick) => (
            <li key={pick.slug}>
              <Link
                to={`/products/${pick.slug}`}
                className="block rounded-full border border-ivory-50/20 bg-noir-950/40 px-3 py-1 text-xs text-ivory-100 backdrop-blur-sm transition hover:border-gold-500 hover:text-gold-300"
              >
                {pick.name}
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div variants={fadeUp} className="mt-6">
        <Link
          to={`/occasions/${occasion.slug}`}
          className="group/cta inline-flex items-center gap-3 text-sm font-semibold whitespace-nowrap text-gold-300"
        >
          <span>
            {OCCASION_HEADING.explore}
            <span className="sr-only"> {occasion.name}</span>
          </span>
          <span className="grid size-9 place-items-center rounded-full bg-gold-500 text-noir-950 transition duration-500 ease-luxe group-hover/cta:translate-x-1">
            <FaArrowRight className="size-3" />
          </span>
        </Link>
      </motion.div>
    </motion.div>
  )
}

export default OccasionDetails
