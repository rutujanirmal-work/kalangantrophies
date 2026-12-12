import { motion } from 'motion/react'
import { FaArrowUp, FaGoogle, FaStar } from 'react-icons/fa6'
import { SITE_INFO } from '../../constants/siteInfo'
import { ALL_CATEGORIES } from '../../constants/productCategories'
import { COMPANY_LINKS, DEMO_CREDIT, FOOTER_ABOUT } from '../../constants/footer'
import { EASE_LUXE } from '../../animations/variants'
import Logo from '../Logo'
import SocialLinks from '../SocialLinks'
import FooterCta from './FooterCta'
import FooterColumn from './FooterColumn'
import FooterContact from './FooterContact'

const CURRENT_YEAR = new Date().getFullYear()

const PRODUCT_LINKS = [
  ...ALL_CATEGORIES.slice(0, 6).map((c) => ({ label: c.name, to: `/products/${c.slug}` })),
  { label: 'Manpatra', to: '/products/frame-manpatra' },
  { label: 'View all products', to: '/products' },
]

function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-noir-950 text-ivory-50">
      <FooterCta />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="h-px bg-linear-to-r from-transparent via-gold-500/40 to-transparent" />
      </div>

      {/* Links */}
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr] lg:px-10">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-noir-300">{FOOTER_ABOUT}</p>

          <a
            href={SITE_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group border-hairline mt-8 inline-flex items-center gap-4 rounded-2xl bg-noir-900 px-5 py-4 transition duration-500 ease-luxe hover:-translate-y-1 hover:shadow-glow"
          >
            <span className="grid size-10 place-items-center rounded-full bg-ivory-50 text-noir-950">
              <FaGoogle className="size-4" />
            </span>
            <span>
              <span className="flex items-center gap-2">
                <span className="font-display text-2xl leading-none">{SITE_INFO.google.rating}</span>
                <span className="flex text-gold-500">
                  {Array.from({ length: 5 }, (_, i) => (
                    <FaStar key={i} className="size-3" />
                  ))}
                </span>
              </span>
              <span className="mt-1 block text-xs text-noir-300">
                {SITE_INFO.google.reviews} Google reviews
              </span>
            </span>
          </a>

          <SocialLinks className="mt-8" />
        </div>

        <FooterColumn title="Products" links={PRODUCT_LINKS} />
        <FooterColumn title="Company" links={COMPANY_LINKS} />
        <FooterContact />
      </div>

      {/* Giant wordmark: soft gold base + a running light sweeping across it */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden px-4">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE_LUXE }}
          className="relative text-center font-display text-[19vw] leading-[0.9] font-semibold tracking-tighter"
        >
          <p className="text-gold-gradient pb-[0.25em] opacity-45">Kalangan</p>
          <p className="text-shine absolute inset-x-0 top-0 pb-[0.25em]">Kalangan</p>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-noir-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-noir-300 sm:flex-row lg:px-10">
          <p>
            © {CURRENT_YEAR} {SITE_INFO.name}. All rights reserved.
          </p>
          <p>
            {DEMO_CREDIT.text}{' '}
            <a href={DEMO_CREDIT.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-300 underline-offset-4 hover:text-gold-500 hover:underline">
              {DEMO_CREDIT.name}
            </a>
          </p>
          <p>
            Crafted with pride in Nigdi, Pune ·{' '}
            <span lang="mr" className="text-gold-500">
              {SITE_INFO.marathiName}
            </span>
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 font-semibold text-gold-300"
          >
            Back to top
            <span className="border-hairline grid size-8 place-items-center rounded-full transition duration-500 ease-luxe group-hover:-translate-y-1 group-hover:bg-gold-500 group-hover:text-noir-950">
              <FaArrowUp className="size-3" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
