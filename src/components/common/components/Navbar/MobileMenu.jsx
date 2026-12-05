import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { FaChevronDown, FaPhone, FaWhatsapp } from 'react-icons/fa6'
import { HOME_PATH, NAV_ITEMS, QUOTE_PATH } from '../../constants/navigation'
import { PRODUCT_GROUPS } from '../../constants/productCategories'
import { OCCASIONS } from '../../constants/occasions'
import { SITE_INFO, whatsappLink } from '../../constants/siteInfo'
import { EASE_LUXE, fadeUp, stagger } from '../../animations/variants'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import Button from '../Button'
import SocialLinks from '../SocialLinks'

// Sub-links shown when a menu item is expanded on mobile.
function SubMenu({ type, onNavigate }) {
  const items =
    type === 'products'
      ? PRODUCT_GROUPS.flatMap((g) => g.categories).map((c) => ({ to: `/products/${c.slug}`, label: c.name }))
      : OCCASIONS.map((o) => ({ to: `/occasions/${o.slug}`, label: o.name }))

  return (
    <motion.ul
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE_LUXE }}
      className="grid grid-cols-1 gap-x-4 overflow-hidden sm:grid-cols-2"
    >
      {items.map((item) => (
        <li key={item.to}>
          <Link to={item.to} onClick={onNavigate} className="block py-2 text-sm text-noir-300 transition hover:text-gold-300">
            {item.label}
          </Link>
        </li>
      ))}
      <li className="sm:col-span-2">
        <Link
          to={type === 'products' ? '/products' : '/occasions'}
          onClick={onNavigate}
          className="block py-2 text-sm font-semibold text-gold-300"
        >
          View all {type} →
        </Link>
      </li>
    </motion.ul>
  )
}

function MobileMenu({ open, onNavigate }) {
  const [expanded, setExpanded] = useState(null)
  useLockBodyScroll(open)

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ clipPath: 'circle(0% at calc(100% - 2.75rem) 2.5rem)' }}
          animate={{ clipPath: 'circle(150% at calc(100% - 2.75rem) 2.5rem)' }}
          exit={{ clipPath: 'circle(0% at calc(100% - 2.75rem) 2.5rem)' }}
          transition={{ duration: 0.7, ease: EASE_LUXE }}
          className="grain bg-spotlight fixed inset-0 z-40 overflow-y-auto bg-noir-950 lg:hidden"
        >
          <div className="flex min-h-full flex-col px-6 pt-28 pb-10">
            <motion.ul variants={stagger(0.06, 0.25)} initial="hidden" animate="show" className="divide-y divide-noir-800">
              {NAV_ITEMS.map((item) => (
                <motion.li key={item.to} variants={fadeUp} className="py-1">
                  {item.menu ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setExpanded((e) => (e === item.menu ? null : item.menu))}
                        aria-expanded={expanded === item.menu}
                        className="flex w-full items-center justify-between py-3 text-left font-display text-3xl text-ivory-50"
                      >
                        {item.label}
                        <FaChevronDown
                          className={`size-4 text-gold-500 transition duration-500 ease-luxe ${expanded === item.menu ? 'rotate-180' : ''}`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded === item.menu && <SubMenu type={item.menu} onNavigate={onNavigate} />}
                      </AnimatePresence>
                    </>
                  ) : (
                    <NavLink
                      to={item.to}
                      end={item.to === HOME_PATH}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        `block py-3 font-display text-3xl transition ${isActive ? 'text-gold-gradient italic' : 'text-ivory-50 hover:text-gold-300'}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  )}
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ delay: 0.6 }}
              className="mt-auto space-y-6 pt-10"
            >
              <Button to={QUOTE_PATH} size="lg" onClick={onNavigate} className="w-full">
                Get a Quote
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <Button href={SITE_INFO.phones[0].href} variant="outline" className="w-full">
                  <FaPhone className="size-3.5" /> Call
                </Button>
                <Button href={whatsappLink()} variant="outline" className="w-full">
                  <FaWhatsapp className="size-4" /> WhatsApp
                </Button>
              </div>
              <div className="flex items-center justify-between gap-4">
                <SocialLinks size="sm" />
                <p className="text-right text-xs text-noir-300">
                  {SITE_INFO.hours.map((h) => (
                    <span key={h.days} className="block">
                      {h.days}: {h.time}
                    </span>
                  ))}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default MobileMenu
