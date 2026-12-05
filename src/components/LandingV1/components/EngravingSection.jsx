import { motion } from 'motion/react'
import { EASE_LUXE, fadeUp, stagger } from '../../common/animations/variants'
import { ENGRAVING_HEADING } from '../constants/engravingContent'
import { useEngraving } from '../hooks/useEngraving'
import EngravingPlaque from './EngravingPlaque'
import EngravingForm from './EngravingForm'

// "Try your engraving": type on the left (phone: below), see it engraved on the plaque.
function EngravingSection() {
  const engraving = useEngraving()

  return (
    <section aria-labelledby="engraving-title" className="grain relative overflow-hidden bg-noir-950 py-20 sm:py-28">
      {/* Phone: heading → plaque → form. Desktop: plaque on the left, heading + form on the right. */}
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-x-20 lg:gap-y-10 lg:px-10">
        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="lg:col-start-2 lg:row-start-1 lg:self-end"
        >
          <motion.p variants={fadeUp} className="label flex items-center gap-3 text-gold-500">
            <span className="h-px w-8 bg-gold-500" />
            {ENGRAVING_HEADING.label}
          </motion.p>
          <motion.h2
            id="engraving-title"
            variants={fadeUp}
            className="mt-4 text-4xl leading-[1.05] font-medium text-ivory-50 sm:text-5xl lg:text-6xl"
          >
            {ENGRAVING_HEADING.title} <em className="text-gold-gradient pr-1">{ENGRAVING_HEADING.highlight}</em>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 max-w-md text-sm leading-relaxed text-noir-300 sm:text-base">
            {ENGRAVING_HEADING.intro}
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: EASE_LUXE }}
          className="mx-auto w-full max-w-sm sm:max-w-md lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center"
        >
          <EngravingPlaque values={engraving.values} style={engraving.style} plate={engraving.plate} />
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="lg:col-start-2 lg:row-start-2"
        >
          <EngravingForm engraving={engraving} />
        </motion.div>
      </div>
    </section>
  )
}

export default EngravingSection
