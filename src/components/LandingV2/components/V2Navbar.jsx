import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { FaArrowRight, FaBars, FaXmark } from 'react-icons/fa6'
import { EASE_LUXE } from '../../common/animations/variants'
import { whatsappLink } from '../../common/constants/siteInfo'
import { V2_NAV_CTA, V2_NAV_LINKS } from '../constants/navContent'

function V2Logo() {
  return (
    <Link to="/v2" className="flex items-center gap-2" aria-label="Kalangan Trophies, home">
      <span className="grid size-8 place-items-center rounded-full bg-v2-ink font-v2-display text-sm font-bold text-v2-white">
        K
      </span>
      <span className="font-v2-display text-lg font-bold tracking-tight">
        Kalangan<span className="text-v2-gold">.</span>
      </span>
    </Link>
  )
}

// Floating pill navbar, centred at the top. It tightens and gains a shadow once you scroll.
// Hovering a link slides a soft champagne pill behind it. Phone: a dropdown card.
function V2Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 30))

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <motion.nav
        aria-label="Main"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE_LUXE, delay: 0.2 }}
        className={`pointer-events-auto relative flex w-full items-center justify-between gap-6 rounded-full border bg-v2-white/80 py-2 pr-2 pl-5 backdrop-blur-xl transition-all duration-500 ease-luxe ${
          scrolled ? 'max-w-4xl border-v2-line shadow-v2-card' : 'max-w-6xl border-transparent'
        }`}
      >
        <V2Logo />

        <ul className="hidden items-center md:flex" onMouseLeave={() => setHovered(null)}>
          {V2_NAV_LINKS.map((link) => (
            <li key={link.href} className="relative" onMouseEnter={() => setHovered(link.href)}>
              {hovered === link.href && (
                <motion.span
                  layoutId="v2-nav-hover"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-v2-champagne"
                />
              )}
              <a href={link.href} className="relative block px-4 py-2 text-sm font-medium text-v2-ink/80 transition hover:text-v2-ink">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden h-11 items-center gap-2 rounded-full bg-v2-ink px-5 text-sm font-semibold text-v2-white transition hover:bg-v2-gold sm:inline-flex"
          >
            {V2_NAV_CTA}
            <FaArrowRight className="size-3 -rotate-45 transition duration-300 group-hover:rotate-0" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center rounded-full bg-v2-champagne text-v2-ink md:hidden"
          >
            {menuOpen ? <FaXmark className="size-4" /> : <FaBars className="size-4" />}
          </button>
        </div>

        {/* Phone menu: a card that drops down under the pill */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.3, ease: EASE_LUXE }}
              className="absolute inset-x-0 top-full mt-3 origin-top rounded-3xl border border-v2-line bg-v2-white p-3 shadow-v2-card md:hidden"
            >
              <ul>
                {V2_NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between rounded-2xl px-4 py-3 font-v2-display text-lg font-semibold hover:bg-v2-mist"
                    >
                      {link.label}
                      <FaArrowRight className="size-3 text-v2-gold" />
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex h-12 items-center justify-center rounded-2xl bg-v2-gold font-semibold text-v2-white"
              >
                {V2_NAV_CTA}
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  )
}

export default V2Navbar
