import { useId, useState } from 'react'
import { motion } from 'motion/react'
import { FaPlus } from 'react-icons/fa6'
import { fadeUp, stagger } from '../../common/animations/variants'
import { FAQS } from '../constants/faqVisitContent'

// One question open at a time. The answer opens with a smooth height change
// (grid-rows 0fr → 1fr) and the gold "+" turns into a "×".
function FaqAccordion() {
  const [open, setOpen] = useState(0)
  const baseId = useId()

  return (
    <motion.ul
      variants={stagger(0.08)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="border-t border-noir-800"
    >
      {FAQS.map((item, i) => {
        const isOpen = open === i
        const panelId = `${baseId}-panel-${i}`
        return (
          <motion.li key={item.q} variants={fadeUp} className="border-b border-noir-800">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center gap-5 py-5 text-left sm:py-6"
              >
                <span className={`font-display text-sm transition ${isOpen ? 'text-gold-500' : 'text-noir-500'}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span
                  className={`flex-1 font-display text-lg transition duration-500 sm:text-xl ${
                    isOpen ? 'text-ivory-50' : 'text-ivory-100/75 group-hover:text-ivory-50'
                  }`}
                >
                  {item.q}
                </span>
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full border transition duration-500 ease-luxe ${
                    isOpen
                      ? 'rotate-45 border-gold-500 bg-gold-500 text-noir-950'
                      : 'border-noir-700 text-gold-300 group-hover:border-gold-500/60'
                  }`}
                >
                  <FaPlus className="size-3" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              className={`grid transition-all duration-500 ease-luxe ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
              <div className="overflow-hidden">
                <p className="max-w-xl pb-6 pl-10 text-sm leading-relaxed text-noir-300 sm:text-base">{item.a}</p>
              </div>
            </div>
          </motion.li>
        )
      })}
    </motion.ul>
  )
}

export default FaqAccordion
