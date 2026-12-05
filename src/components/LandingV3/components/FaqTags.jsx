import { useState } from 'react'
import { FaArrowRotateLeft, FaArrowRotateRight, FaWhatsapp } from 'react-icons/fa6'
import { whatsappLink } from '../../common/constants/siteInfo'
import { V3_FAQS, V3_TAGS, askMessage } from '../constants/visitContent'

const pad = (n) => String(n).padStart(2, '0')

// Tag shape: corners cut at the top
const TAG_SHAPE = '[clip-path:polygon(14%_0,86%_0,100%_11%,100%_100%,0_100%,0_11%)]'
// Tag papers, in turn
const PAPERS = ['bg-v3-porcelain', 'bg-[#f1e3c2]', 'bg-[#e9e2d3]']

// The questions as product tags hanging from brass rails. Tap a tag to flip it to the answer.
// Desktop: all four on one rail. Tablet: two rails of two. Phone: one rail, swipe along it.
function FaqTags() {
  const [flipped, setFlipped] = useState(() => new Set())
  const toggle = (i) =>
    setFlipped((s) => {
      const next = new Set(s)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })

  const all = V3_FAQS.map((f, i) => ({ ...f, i }))
  const pairs = [all.slice(0, 2), all.slice(2, 4)]

  const tag = (f) => <Tag key={f.q} faq={f} index={f.i} flipped={flipped.has(f.i)} onFlip={() => toggle(f.i)} />

  return (
    <div id="faq" className="mx-auto mt-24 max-w-6xl scroll-mt-20 sm:mt-32">
      <h2 className="px-5 text-center text-[2.1rem] leading-[1.05] sm:text-5xl">
        {V3_TAGS.title} <em className="text-v3-brass">{V3_TAGS.highlight}</em>
      </h2>

      {/* Phone: one rail, swipe */}
      <div className="relative mt-8 md:hidden">
        <Rail />
        <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-6 [scrollbar-width:none]">
          {V3_FAQS.map((f, i) => (
            <li key={f.q} className="w-[78vw] max-w-[19rem] shrink-0 snap-center">
              {tag({ ...f, i })}
            </li>
          ))}
        </ul>
      </div>

      {/* Tablet: two rails of two */}
      <div className="mt-10 hidden space-y-10 px-8 md:block lg:hidden">
        {pairs.map((row, r) => (
          <div key={r} className="relative">
            <Rail />
            <ul className="grid grid-cols-2 gap-6 px-4">
              {row.map((f) => (
                <li key={f.q}>{tag(f)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Desktop: one rail of four */}
      <div className="relative mt-12 hidden px-8 lg:block">
        <Rail />
        <ul className="grid grid-cols-4 gap-5 px-4">
          {all.map((f) => (
            <li key={f.q}>{tag(f)}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// A brass rail with brackets at the ends
function Rail() {
  return (
    <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2.5">
      <span className="absolute inset-x-0 top-0 h-2.5 rounded-full bg-[linear-gradient(180deg,#f3dfa2,#b4852f_55%,#7d5a1c)] shadow-[0_4px_6px_-2px_rgb(60_40_10/0.4)]" />
      <span className="absolute top-0 left-0 size-4 -translate-y-0.5 rounded-full bg-[#7d5a1c]" />
      <span className="absolute top-0 right-0 size-4 -translate-y-0.5 rounded-full bg-[#7d5a1c]" />
    </div>
  )
}

// One tag on its string. Front: the question. Back: the answer and a WhatsApp link.
function Tag({ faq, index, flipped, onFlip }) {
  const paper = PAPERS[index % PAPERS.length]
  return (
    <div className="group relative pt-10">
      {/* string from the rail to the hole */}
      <span aria-hidden="true" className="absolute top-1 left-1/2 h-12 w-px -translate-x-1/2 bg-[#6b5a3e]" />
      <div className="origin-top transition-transform duration-500 ease-out group-hover:rotate-[1.5deg] [perspective:1200px]">
        <div
          className={`relative h-[19rem] transition-transform duration-700 [transform-style:preserve-3d] ${flipped ? '[transform:rotateY(180deg)]' : ''}`}
        >
          {/* front */}
          <button
            type="button"
            onClick={onFlip}
            aria-expanded={flipped}
            aria-controls={`tag-${index}`}
            inert={flipped}
            className={`absolute inset-0 flex flex-col px-6 pt-10 pb-5 text-left shadow-[0_18px_30px_-18px_rgb(40_30_10/0.5)] [backface-visibility:hidden] ${paper} ${TAG_SHAPE}`}
          >
            <Hole />
            <span className="text-xs font-bold tracking-[0.2em] text-v3-brass">Q{pad(index + 1)}</span>
            <span className="mt-2 flex-1 font-v3-display text-[1.65rem] leading-[1.15] text-v3-ink">{faq.q}</span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-v3-ink/60">
              <FaArrowRotateRight className="size-3 text-v3-brass" />
              {V3_TAGS.flip}
            </span>
          </button>

          {/* back */}
          <div
            id={`tag-${index}`}
            inert={!flipped}
            aria-hidden={!flipped}
            className={`absolute inset-0 flex flex-col bg-v3-ink px-6 pt-10 pb-5 text-left text-v3-porcelain shadow-[0_18px_30px_-18px_rgb(40_30_10/0.5)] [backface-visibility:hidden] [transform:rotateY(180deg)] ${TAG_SHAPE}`}
          >
            <Hole dark />
            <span className="text-xs font-bold tracking-[0.2em] text-v3-brass-light">A{pad(index + 1)}</span>
            <p className="mt-2 flex-1 text-[0.92rem] leading-relaxed text-v3-porcelain/90">{faq.a}</p>
            <div className="flex items-center justify-between gap-2">
              <a
                href={whatsappLink(askMessage(faq.q))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-v3-porcelain underline-offset-4 hover:text-v3-brass-light hover:underline"
              >
                <FaWhatsapp className="size-3.5 text-[#25d366]" />
                {V3_TAGS.ask}
              </a>
              <button
                type="button"
                onClick={onFlip}
                aria-label={V3_TAGS.back}
                className="grid size-7 place-items-center rounded-full border border-v3-porcelain/25 transition hover:border-v3-brass-light"
              >
                <FaArrowRotateLeft className="size-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// The punched hole the string goes through
function Hole({ dark }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute top-3 left-1/2 size-4 -translate-x-1/2 rounded-full bg-v3-paper shadow-[inset_0_1px_2px_rgb(0_0_0/0.35)] ring-2 ${dark ? 'ring-v3-brass/60' : 'ring-v3-brass/40'}`}
    />
  )
}

export default FaqTags
