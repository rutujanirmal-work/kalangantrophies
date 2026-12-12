import { motion } from 'motion/react'
import { FaArrowUp, FaStar } from 'react-icons/fa6'
import { SITE_INFO } from '../../common/constants/siteInfo'
import { SOCIAL_LINKS } from '../../common/constants/socialLinks'
import { DEMO_CREDIT } from '../../common/constants/footer'
import { V3_FOOTER, V3_FOOTER_LINKS } from '../constants/closingContent'

const WORD = 'Kalangan'
const YEAR = new Date().getFullYear()
// Each letter is painted with the gradient only inside its own box, so the box gets room around
// the letter (descender of the g, the tails of a and K), taken back with negative margins.
const BRASS_TEXT =
  'bg-[linear-gradient(180deg,#e6c987,#a8792c_50%,#6e4f18)] bg-clip-text text-transparent -mx-[0.06em] px-[0.06em] -mt-[0.1em] pt-[0.1em] -mb-[0.28em] pb-[0.28em]'

// Version 3 footer: about + rating + socials, links to the sections, the address and hours, the
// phones; then a big brass "Kalangan." whose letters rise into place, and a bottom bar.
function V3Footer() {
  const { address, google } = SITE_INFO
  const heading = 'text-xs font-semibold tracking-[0.2em] text-v3-brass uppercase'

  return (
    <footer className="overflow-hidden pt-16 sm:pt-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1.2fr] lg:px-10">
        <div>
          <p className="font-v3-display text-3xl">
            {SITE_INFO.name}
            <span lang="mr" className="mt-1 block text-base text-v3-brass">
              {SITE_INFO.marathiName}
            </span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-v3-muted">{V3_FOOTER.about}</p>
          <a
            href={SITE_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-v3-stone bg-v3-porcelain px-4 py-1.5 text-sm font-semibold transition hover:border-v3-brass"
          >
            <FaStar className="size-3.5 text-v3-brass" /> {google.rating} · {google.reviews} Google reviews
          </a>
          <ul className="mt-5 flex gap-2">
            {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="grid size-10 place-items-center rounded-full border border-v3-ink/15 transition duration-300 hover:-translate-y-1 hover:border-v3-brass hover:bg-v3-brass hover:text-v3-porcelain"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <p className={heading}>{V3_FOOTER.explore}</p>
          <ul className="mt-5 space-y-3">
            {V3_FOOTER_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="group inline-flex items-center gap-2 font-medium hover:text-v3-brass">
                  <span className="h-px w-0 bg-v3-brass transition-all duration-300 group-hover:w-4" />
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={heading}>{V3_FOOTER.visit}</p>
          <address className="mt-5 text-sm leading-relaxed text-v3-muted not-italic">
            {address.line1}
            <br />
            {address.line2}
            <br />
            {address.city}
          </address>
          <div className="mt-4 space-y-1 text-sm">
            {SITE_INFO.hours.map((h) => (
              <p key={h.days}>
                <span className="font-semibold">{h.days}</span> <span className="text-v3-muted">· {h.time}</span>
              </p>
            ))}
          </div>
        </div>

        <div>
          <p className={heading}>{V3_FOOTER.contact}</p>
          <ul className="mt-5 space-y-3 text-sm">
            {SITE_INFO.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="font-semibold hover:text-v3-brass">
                  {p.display}
                </a>
                <span className="ml-2 text-xs text-v3-muted">{p.label}</span>
              </li>
            ))}
            <li>
              <a href={`mailto:${SITE_INFO.email}`} className="font-semibold break-all hover:text-v3-brass">
                {SITE_INFO.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Big brass wordmark */}
      <p
        aria-hidden="true"
        className="mt-14 flex justify-center px-2 pb-[0.3em] font-v3-display text-[22vw] leading-[0.85] tracking-tight select-none"
      >
        {[...WORD].map((ch, i) => (
          <motion.span
            key={i}
            initial={{ y: '60%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: 'spring', stiffness: 160, damping: 18, delay: i * 0.05 }}
            className={`inline-block ${BRASS_TEXT}`}
          >
            {ch}
          </motion.span>
        ))}
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 12, delay: WORD.length * 0.05 + 0.15 }}
          className="inline-block text-v3-ink"
        >
          .
        </motion.span>
      </p>

      <div className="border-t border-v3-stone">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5 text-sm text-v3-muted lg:px-10">
          <p>
            © {YEAR} {V3_FOOTER.rights}
          </p>
          <p>
            {DEMO_CREDIT.text}{' '}
            <a href={DEMO_CREDIT.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-v3-ink underline-offset-4 hover:text-v3-brass hover:underline">
              {DEMO_CREDIT.name}
            </a>
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 font-semibold text-v3-ink"
          >
            {V3_FOOTER.backToTop}
            <span className="grid size-8 place-items-center rounded-full bg-v3-ink text-v3-porcelain transition duration-300 group-hover:-translate-y-1 group-hover:bg-v3-brass">
              <FaArrowUp className="size-3" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default V3Footer
