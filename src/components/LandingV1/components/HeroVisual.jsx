import { motion } from 'motion/react'
import { EASE_LUXE } from '../../common/animations/variants'
import GoldDust from '../../common/animations/GoldDust'
import { useMouseParallax } from '../../common/hooks/useMouseParallax'
import { HERO_CONTENT } from '../constants/heroContent'
import heroDesktop from '../../../assets/landing-v1/hero-desktop.webp'
import heroMobile from '../../../assets/landing-v1/hero-mobile.webp'

// The trophy photo.
// Phone: sits BELOW the text and fades in from the top (so text never covers it).
// Tablet/desktop: the WHOLE photo is shown at its true 3:2 shape (never cropped),
// right-aligned and as tall as the hero; its empty black left side fades into the stage.
// Effects: slow zoom-in on load, mouse parallax, gold dust in the spotlight.
const desktopBeamX = (width, height) => 1 - (0.31 * Math.min(width, height * 1.5)) / width

function HeroVisual() {
  const { x, y } = useMouseParallax(14)

  return (
    <div className="relative -mt-24 h-[62svh] overflow-hidden md:absolute md:inset-0 md:mt-0 md:h-auto">
      <motion.div style={{ x, y }} className="absolute inset-0">
        <motion.picture
          initial={{ scale: 1.14, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.4, ease: EASE_LUXE }}
          className="relative block size-full"
        >
          <source media="(min-width: 768px)" srcSet={heroDesktop} width="1536" height="1024" />
          <img
            src={heroMobile}
            alt={HERO_CONTENT.imageAlt}
            width="1024"
            height="1536"
            fetchPriority="high"
            decoding="async"
            className="size-full object-cover object-bottom md:absolute md:top-1/2 md:right-0 md:h-auto md:max-h-full md:w-auto md:max-w-full md:-translate-y-1/2 md:mask-l-from-65% md:mask-t-from-92% md:mask-b-from-85%"
          />
        </motion.picture>
      </motion.div>

      {/* Fade the photo into the dark stage */}
      <div className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-noir-950 via-noir-950/70 to-transparent md:hidden" />
      <div className="absolute inset-y-0 left-0 hidden w-1/2 bg-linear-to-r from-noir-950 via-noir-950/60 to-transparent md:block" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-noir-950 to-transparent md:hidden" />

      {/* Gold dust in the spotlight beam. On desktop the beam sits at 69% of the photo's
          width, and the photo is right-aligned at width min(hero width, hero height × 1.5). */}
      <GoldDust originX={0.5} spread={0.22} count={40} className="absolute inset-0 size-full md:hidden" />
      <GoldDust originX={desktopBeamX} spread={0.12} count={70} className="absolute inset-0 hidden size-full md:block" />
    </div>
  )
}

export default HeroVisual
