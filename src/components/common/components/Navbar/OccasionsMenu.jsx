import { Link } from 'react-router'
import { motion } from 'motion/react'
import { FaArrowRight } from 'react-icons/fa6'
import { OCCASIONS } from '../../constants/occasions'
import { dropdown, fadeUp, stagger } from '../../animations/variants'

// Compact dropdown for "Occasions", anchored under its menu item.
function OccasionsMenu({ onNavigate }) {
  return (
    <motion.div
      variants={dropdown}
      initial="hidden"
      animate="show"
      exit="exit"
      className="absolute top-full left-1/2 w-[26rem] -translate-x-1/2 pt-4"
    >
      <div className="border-hairline overflow-hidden rounded-3xl bg-noir-950 p-3 shadow-2xl">
        <motion.ul variants={stagger(0.05, 0.05)} initial="hidden" animate="show">
          {OCCASIONS.map(({ slug, name, nameMarathi, blurb, icon: Icon }) => (
            <motion.li key={slug} variants={fadeUp}>
              <Link
                to={`/occasions/${slug}`}
                onClick={onNavigate}
                className="group flex items-center gap-4 rounded-2xl p-3 transition duration-300 hover:bg-noir-900"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-noir-800 text-gold-500 transition duration-500 ease-luxe group-hover:bg-gold-500 group-hover:text-noir-950">
                  <Icon className="size-4" />
                </span>
                <span className="flex-1">
                  <span className="flex items-center gap-2 text-sm font-semibold text-ivory-50">
                    {name}
                    {nameMarathi && (
                      <span lang="mr" className="text-xs font-normal text-gold-500">
                        {nameMarathi}
                      </span>
                    )}
                  </span>
                  <span className="mt-0.5 block text-xs text-noir-300">{blurb}</span>
                </span>
                <FaArrowRight className="size-3 -translate-x-2 text-gold-500 opacity-0 transition duration-300 ease-luxe group-hover:translate-x-0 group-hover:opacity-100" />
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.div>
  )
}

export default OccasionsMenu
