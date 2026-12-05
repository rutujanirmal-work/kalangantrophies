import { motion } from 'motion/react'
import { FaWhatsapp } from 'react-icons/fa6'
import { fadeUp, stagger } from '../../common/animations/variants'
import { whatsappLink } from '../../common/constants/siteInfo'
import { FAQ_HEADING } from '../constants/faqVisitContent'
import FaqAccordion from './FaqAccordion'
import VisitCard from './VisitCard'

// Last homepage section before the footer: FAQ on the left, "Visit us" card on the right.
function FaqVisitSection() {
  return (
    <section aria-labelledby="faq-title" className="grain relative overflow-hidden bg-noir-950 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:px-10">
        <div>
          <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}>
            <motion.p variants={fadeUp} className="label flex items-center gap-3 text-gold-500">
              <span className="h-px w-8 bg-gold-500" />
              {FAQ_HEADING.label}
            </motion.p>
            <motion.h2
              id="faq-title"
              variants={fadeUp}
              className="mt-4 text-4xl leading-[1.05] font-medium text-ivory-50 sm:text-5xl lg:text-6xl"
            >
              {FAQ_HEADING.title} <em className="text-gold-gradient pr-1">{FAQ_HEADING.highlight}</em>
            </motion.h2>
          </motion.div>

          <div className="mt-10">
            <FaqAccordion />
          </div>

          <p className="mt-8 flex flex-wrap items-center gap-3 text-sm text-noir-300">
            {FAQ_HEADING.more}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-gold-300 underline-offset-4 hover:underline"
            >
              <FaWhatsapp className="size-4" /> {FAQ_HEADING.moreCta}
            </a>
          </p>
        </div>

        <div className="lg:pt-4">
          <VisitCard />
        </div>
      </div>
    </section>
  )
}

export default FaqVisitSection
