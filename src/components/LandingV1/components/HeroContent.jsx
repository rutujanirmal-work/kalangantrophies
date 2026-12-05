import { Link } from 'react-router'
import { motion } from 'motion/react'
import { FaArrowRight, FaStar, FaWhatsapp } from 'react-icons/fa6'
import Button from '../../common/components/Button'
import RevealWord from '../../common/animations/RevealWord'
import { fadeUp, stagger } from '../../common/animations/variants'
import { SITE_INFO, whatsappLink } from '../../common/constants/siteInfo'
import { OCCASIONS } from '../../common/constants/occasions'
import { HERO_CONTENT } from '../constants/heroContent'

function HeroContent() {
  const { headline } = HERO_CONTENT

  return (
    <motion.div variants={stagger(0.14, 0.3)} initial="hidden" animate="show" className="max-w-2xl">
      {/* Google rating pill */}
      <motion.a
        variants={fadeUp}
        href={SITE_INFO.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="border-hairline inline-flex items-center gap-3 rounded-full bg-noir-900/70 py-2 pr-4 pl-3 text-xs text-noir-300 backdrop-blur-md transition duration-500 ease-luxe hover:border-gold-500 hover:text-ivory-50"
      >
        <span className="flex text-gold-500" aria-hidden="true">
          {Array.from({ length: 5 }, (_, i) => (
            <FaStar key={i} className="size-3" />
          ))}
        </span>
        <span>
          <strong className="font-semibold text-ivory-50">{SITE_INFO.google.rating}</strong> on Google ·{' '}
          {SITE_INFO.google.reviews} reviews
        </span>
      </motion.a>

      {/* Headline: words rise one by one; "moment." has a running light */}
      <motion.h1
        variants={stagger(0.09)}
        className="mt-7 text-[2.9rem] leading-[1.02] font-semibold text-ivory-50 sm:text-6xl md:mt-[3.2vh] md:text-[clamp(3rem,9.5vh,5.5rem)]"
      >
        {headline.words.map((word) => (
          <span key={word}>
            <RevealWord>{word}</RevealWord>{' '}
          </span>
        ))}
        <RevealWord className="relative italic">
          <span className="text-gold-gradient">{headline.highlight}</span>
          <span aria-hidden="true" className="text-shine absolute inset-0">
            {headline.highlight}
          </span>
        </RevealWord>
      </motion.h1>

      <motion.p variants={fadeUp} className="mt-6 max-w-xl text-base leading-relaxed text-noir-300 sm:text-lg md:mt-[2.6vh]">
        {HERO_CONTENT.subtext}
      </motion.p>

      <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row md:mt-[4vh]">
        <Button to={HERO_CONTENT.primaryCta.to} size="lg">
          {HERO_CONTENT.primaryCta.label} <FaArrowRight className="size-3.5" />
        </Button>
        <Button
          href={whatsappLink(HERO_CONTENT.secondaryCta.message)}
          variant="outline"
          size="lg"
          className="bg-noir-950/50 backdrop-blur-sm"
        >
          <FaWhatsapp className="size-5" /> {HERO_CONTENT.secondaryCta.label}
        </Button>
      </motion.div>

      {/* Occasions shortcut */}
      <motion.div variants={fadeUp} className="mt-10 hidden max-w-xl flex-wrap items-center gap-2 sm:flex md:mt-[4.5vh] short:hidden">
        <span className="label mr-2 text-noir-500">{HERO_CONTENT.madeForLabel}</span>
        {OCCASIONS.map((occasion) => (
          <Link
            key={occasion.slug}
            to={`/occasions/${occasion.slug}`}
            className="rounded-full border border-noir-700 bg-noir-950/40 px-3.5 py-1.5 text-xs text-noir-300 backdrop-blur-sm transition duration-500 ease-luxe hover:border-gold-500/60 hover:text-gold-300"
          >
            {occasion.name}
          </Link>
        ))}
      </motion.div>
    </motion.div>
  )
}

export default HeroContent
