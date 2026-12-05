import { useId, useState } from 'react'
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa6'
import { SITE_INFO, whatsappLink } from '../../common/constants/siteInfo'
import { AWARD_DEFAULT, V2_CTA, ctaMessage } from '../constants/ctaFooterContent'
import { V2_PRODUCTS } from '../constants/productsContent'
import { useShortlistContext } from '../hooks/shortlistContext'
import CrystalAward from './CrystalAward'

const byId = Object.fromEntries(V2_PRODUCTS.map((p) => [p.id, p]))
const MAX = 32

// Version 2, last section: a gold band where you type a name and title and watch it appear
// on a crystal award, then send it (and your shortlist) to the shop on WhatsApp.
function CtaSection() {
  const [name, setName] = useState('')
  const [title, setTitle] = useState('')
  const { items } = useShortlistContext()
  const nameId = useId()
  const titleId = useId()

  const lines = items.filter((i) => byId[i.id]).map(({ id, qty }) => `• ${qty ? `${qty} × ` : ''}${byId[id].name}`)
  const field =
    'mt-2 w-full rounded-2xl border border-white/30 bg-white/15 px-5 py-3.5 text-lg font-semibold text-white placeholder:text-white/55 outline-none transition focus:border-white focus:bg-white/25'

  return (
    <section id="quote" aria-labelledby="v2-cta-title" className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-v2-gold text-v2-white">
        {/* Soft light circles */}
        <span aria-hidden="true" className="absolute -top-40 -right-32 size-[32rem] rounded-full bg-white/10 blur-3xl" />
        <span aria-hidden="true" className="absolute -bottom-48 -left-24 size-[28rem] rounded-full bg-[#7a5512]/25 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:px-10 lg:py-24">
          <div>
            <p className="flex items-center gap-3 text-sm font-semibold tracking-wider text-white/80 uppercase">
              <span className="h-px w-8 bg-white/70" />
              {V2_CTA.eyebrow}
            </p>
            <h2 id="v2-cta-title" className="mt-4 text-4xl leading-[1.02] font-bold sm:text-6xl">
              {V2_CTA.title} <span className="text-v2-ink italic">{V2_CTA.highlight}</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg text-white/85">{V2_CTA.text}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={nameId} className="text-sm font-semibold text-white/85">
                  {V2_CTA.nameLabel}
                </label>
                <input
                  id={nameId}
                  value={name}
                  maxLength={MAX}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={V2_CTA.namePlaceholder}
                  autoComplete="off"
                  className={field}
                />
              </div>
              <div>
                <label htmlFor={titleId} className="text-sm font-semibold text-white/85">
                  {V2_CTA.titleLabel}
                </label>
                <input
                  id={titleId}
                  value={title}
                  maxLength={MAX}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={V2_CTA.titlePlaceholder}
                  autoComplete="off"
                  className={field}
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Quick picks for the award title">
              {V2_CTA.suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setTitle(s)}
                  aria-pressed={title === s}
                  className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition duration-300 ${
                    title === s ? 'border-v2-ink bg-v2-ink text-white' : 'border-white/40 hover:border-white hover:bg-white/15'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={whatsappLink(ctaMessage(name.trim(), title.trim(), lines))}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-v2-ink py-2 pr-2 pl-5 font-semibold whitespace-nowrap sm:pl-6 sm:text-lg transition hover:bg-black"
              >
                <FaWhatsapp className="size-5 text-v2-gold" />
                {V2_CTA.send}
                <span className="grid size-10 place-items-center rounded-full bg-white text-v2-ink transition duration-300 group-hover:translate-x-1">
                  <FaArrowRight className="size-3.5" />
                </span>
              </a>
              <p className="text-white/85">
                {V2_CTA.call}{' '}
                <a href={SITE_INFO.phones[0].href} className="font-semibold text-white underline underline-offset-4">
                  {SITE_INFO.phones[0].display}
                </a>
              </p>
            </div>
            {lines.length > 0 && <p className="mt-4 text-sm text-white/80">✓ {V2_CTA.shortlistNote(lines.length)}</p>}
          </div>

          <CrystalAward
            name={name.trim() || AWARD_DEFAULT.name}
            title={title.trim() || AWARD_DEFAULT.title}
            year={AWARD_DEFAULT.year}
          />
        </div>
      </div>
    </section>
  )
}

export default CtaSection
