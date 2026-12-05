import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { FaChevronDown, FaWhatsapp } from 'react-icons/fa6'
import { HOME_PATH, NAV_ITEMS, QUOTE_PATH } from '../../constants/navigation'
import { whatsappLink } from '../../constants/siteInfo'
import { EASE_LUXE } from '../../animations/variants'
import { useHeaderScroll } from '../../hooks/useHeaderScroll'
import Logo from '../Logo'
import Button from '../Button'
import TopBar from './TopBar'
import ProductsMenu from './ProductsMenu'
import OccasionsMenu from './OccasionsMenu'
import MenuToggle from './MenuToggle'
import MobileMenu from './MobileMenu'

const CLOSE_DELAY = 120 // ms, so the pointer can travel from the item into the panel

function Navbar() {
  const { scrolled, hidden } = useHeaderScroll()
  const [openMenu, setOpenMenu] = useState(null) // 'products' | 'occasions' | null
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeTimer = useRef(null)

  const openDropdown = (menu) => {
    clearTimeout(closeTimer.current)
    setOpenMenu(menu)
  }
  const scheduleClose = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpenMenu(null), CLOSE_DELAY)
  }
  const closeAll = () => {
    clearTimeout(closeTimer.current)
    setOpenMenu(null)
    setMobileOpen(false)
  }

  // Escape closes any open menu
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeAll()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      clearTimeout(closeTimer.current)
    }
  }, [])

  // Scrolling the page closes an open dropdown
  useEffect(() => {
    if (!openMenu) return
    const start = window.scrollY
    const onScroll = () => Math.abs(window.scrollY - start) > 60 && setOpenMenu(null)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [openMenu])

  const isHidden = hidden && !mobileOpen && !openMenu

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: isHidden ? '-100%' : '0%' }}
        transition={{ duration: 0.5, ease: EASE_LUXE }}
        className="sticky top-0 z-50"
        onMouseLeave={scheduleClose}
      >
        <AnimatePresence initial={false}>
          {!scrolled && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE_LUXE }}
              className="overflow-hidden"
            >
              <TopBar />
            </motion.div>
          )}
        </AnimatePresence>

        <div
          className={`relative transition-all duration-500 ease-luxe ${
            scrolled || openMenu
              ? 'border-b border-gold-500/20 bg-noir-950/85 shadow-[0_10px_40px_-15px_rgb(0_0_0/0.6)] backdrop-blur-xl'
              : 'border-b border-transparent bg-noir-950'
          }`}
        >
          <nav
            aria-label="Main"
            className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 transition-all duration-500 ease-luxe lg:px-6 xl:gap-6 xl:px-10 ${
              scrolled ? 'h-16' : 'h-20'
            }`}
          >
            <Logo onClick={closeAll} />

            {/* Desktop links */}
            <ul className="hidden items-center gap-1 lg:flex">
              {NAV_ITEMS.map((item) => (
                <li
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => (item.menu ? openDropdown(item.menu) : scheduleClose())}
                >
                  {item.menu ? (
                    <button
                      type="button"
                      onClick={() => setOpenMenu((m) => (m === item.menu ? null : item.menu))}
                      aria-expanded={openMenu === item.menu}
                      aria-haspopup="true"
                      className={`group inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition xl:px-4 ${
                        openMenu === item.menu ? 'text-gold-300' : 'text-ivory-50/80 hover:text-ivory-50'
                      }`}
                    >
                      {item.label}
                      <FaChevronDown
                        className={`size-2.5 transition duration-500 ease-luxe ${openMenu === item.menu ? 'rotate-180 text-gold-500' : ''}`}
                      />
                    </button>
                  ) : (
                    <NavLink
                      to={item.to}
                      end={item.to === HOME_PATH}
                      onClick={closeAll}
                      className={({ isActive }) =>
                        `relative block rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition xl:px-4 ${
                          isActive ? 'text-gold-300' : 'text-ivory-50/80 hover:text-ivory-50'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {item.label}
                          {isActive && (
                            <motion.span
                              layoutId="nav-active"
                              transition={{ duration: 0.5, ease: EASE_LUXE }}
                              className="absolute inset-x-4 -bottom-0.5 h-px bg-linear-to-r from-transparent via-gold-500 to-transparent"
                            />
                          )}
                        </>
                      )}
                    </NavLink>
                  )}

                  {item.menu === 'occasions' && (
                    <AnimatePresence>
                      {openMenu === 'occasions' && <OccasionsMenu onNavigate={closeAll} />}
                    </AnimatePresence>
                  )}
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="border-hairline hidden size-11 place-items-center rounded-full text-gold-300 transition duration-500 ease-luxe hover:bg-gold-500 hover:text-noir-950 sm:grid lg:hidden xl:grid"
              >
                <FaWhatsapp className="size-5" />
              </a>
              <div className="hidden sm:block">
                <Button to={QUOTE_PATH} size="sm" onClick={closeAll}>
                  Get a Quote
                </Button>
              </div>
              <MenuToggle open={mobileOpen} onClick={() => setMobileOpen((o) => !o)} />
            </div>
          </nav>

          <AnimatePresence>{openMenu === 'products' && <ProductsMenu onNavigate={closeAll} />}</AnimatePresence>
        </div>
      </motion.header>

      <MobileMenu open={mobileOpen} onNavigate={closeAll} />
    </>
  )
}

export default Navbar
