import { motion } from 'motion/react'
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa6'
import { FOOTER_CTA } from '../../constants/footer'
import { QUOTE_PATH } from '../../constants/navigation'
import { whatsappLink } from '../../constants/siteInfo'
import { fadeUp, stagger } from '../../animations/variants'
import Button from '../Button'

// Big closing call-to-action above the footer links.
function FooterCta() {
  return (
    <motion.div
      variants={stagger(0.12)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      className="bg-spotlight relative mx-auto max-w-4xl px-6 py-24 text-center lg:py-32"
    >
      <motion.p variants={fadeUp} className="label text-gold-500">
        {FOOTER_CTA.label}
      </motion.p>
      <motion.h2 variants={fadeUp} className="mt-6 text-4xl leading-[1.1] text-ivory-50 sm:text-5xl lg:text-6xl">
        {FOOTER_CTA.title} <span className="text-gold-gradient italic">{FOOTER_CTA.highlight}</span>{' '}
        {FOOTER_CTA.titleEnd}
      </motion.h2>
      <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-xl text-base text-noir-300 sm:text-lg">
        {FOOTER_CTA.text}
      </motion.p>
      <motion.div variants={fadeUp} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button to={QUOTE_PATH} size="lg">
          Get a Quote <FaArrowRight className="size-3.5" />
        </Button>
        <Button href={whatsappLink()} variant="outline" size="lg">
          <FaWhatsapp className="size-5" /> Chat on WhatsApp
        </Button>
      </motion.div>
    </motion.div>
  )
}

export default FooterCta
