import { motion } from 'motion/react'
import { FaArrowUp, FaStar } from 'react-icons/fa6'
import { SITE_INFO } from '../../common/constants/siteInfo'
import { SOCIAL_LINKS } from '../../common/constants/socialLinks'
import { DEMO_CREDIT } from '../../common/constants/footer'
import { FOOTER_LINKS, V2_FOOTER } from '../constants/ctaFooterContent'

const WORD = 'Kalangan'
const YEAR = new Date().getFullYear()

// Light footer: links, visit and contact columns, then a giant "Kalangan." wordmark
// whose letters rise into place, and a bottom bar with "Back to top".
function V2Footer() {
  const { address, google } = SITE_INFO
  const heading = 'text-xs font-semibold tracking-wider text-v2-gold uppercase'

  return (
    <footer className="overflow-hidden bg-v2-white pt-16 sm:pt-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1.2fr] lg:px-10">
        <div>
          <p className="max-w-xs leading-relaxed text-v2-muted">{V2_FOOTER.about}</p>
          <a
            href={SITE_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-v2-mist px-4 py-2 text-sm font-semibold transition hover:bg-v2-champagne"
          >
            <FaStar className="size-3.5 text-v2-gold" /> {google.rating} · {google.reviews} Google reviews
          </a>
          <ul className="mt-6 flex gap-2">
            {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="grid size-10 place-items-center rounded-full border border-v2-line transition duration-300 hover:-translate-y-1 hover:border-v2-gold hover:bg-v2-gold hover:text-white"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <p className={heading}>{V2_FOOTER.explore}</p>
          <ul className="mt-5 space-y-3">
            {FOOTER_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="group inline-flex items-center gap-2 font-medium hover:text-v2-gold-dark">
                  <span className="h-px w-0 bg-v2-gold transition-all duration-300 group-hover:w-4" />
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={heading}>{V2_FOOTER.visit}</p>
          <address className="mt-5 leading-relaxed text-v2-muted not-italic">
            {address.line1}
            <br />
            {address.line2}
            <br />
            {address.city}
          </address>
          <div className="mt-4 space-y-1 text-sm">
            {SITE_INFO.hours.map((h) => (
              <p key={h.days}>
                <span className="font-semibold">{h.days}</span> <span className="text-v2-muted">· {h.time}</span>
              </p>
            ))}
          </div>
        </div>

        <div>
          <p className={heading}>{V2_FOOTER.contact}</p>
          <ul className="mt-5 space-y-3">
            {SITE_INFO.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="font-semibold hover:text-v2-gold-dark">
                  {p.display}
                </a>
                <span className="ml-2 text-xs text-v2-muted">{p.label}</span>
              </li>
            ))}
            <li>
              <a href={`mailto:${SITE_INFO.email}`} className="font-semibold break-all hover:text-v2-gold-dark">
                {SITE_INFO.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Giant wordmark */}
      <p
        aria-hidden="true"
        className="mt-16 flex justify-center px-2 pb-[0.2em] font-v2-display text-[17.5vw] leading-[0.85] font-bold tracking-tighter text-v2-ink select-none lg:text-[18vw]"
      >
        {[...WORD].map((ch, i) => (
          <motion.span
            key={i}
            initial={{ y: '60%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: 'spring', stiffness: 160, damping: 18, delay: i * 0.05 }}
            className="inline-block"
          >
            {ch}
          </motion.span>
        ))}
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 12, delay: WORD.length * 0.05 + 0.15 }}
          className="inline-block text-v2-gold"
        >
          .
        </motion.span>
      </p>

      <div className="border-t border-v2-line">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5 text-sm text-v2-muted lg:px-10">
          <p>
            © {YEAR} {V2_FOOTER.rights}
          </p>
          <p>
            {DEMO_CREDIT.text}{' '}
            <a href={DEMO_CREDIT.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-v2-ink underline-offset-4 hover:text-v2-gold-dark hover:underline">
              {DEMO_CREDIT.name}
            </a>
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 font-semibold text-v2-ink"
          >
            {V2_FOOTER.backToTop}
            <span className="grid size-8 place-items-center rounded-full bg-v2-ink text-white transition duration-300 group-hover:-translate-y-1">
              <FaArrowUp className="size-3" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default V2Footer
