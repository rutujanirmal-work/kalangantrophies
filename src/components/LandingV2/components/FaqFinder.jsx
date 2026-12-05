import { useId, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { FaArrowLeft, FaArrowRight, FaMagnifyingGlass, FaWhatsapp, FaXmark } from 'react-icons/fa6'
import { whatsappLink } from '../../common/constants/siteInfo'
import { FAQ_GROUPS, V2_FAQ_HEADING, V2_FAQS, askMessage } from '../constants/faqContent'

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const GROUP_LABEL = Object.fromEntries(FAQ_GROUPS.map((g) => [g.id, g.label]))

// Wraps the words you typed in a gold mark
function Marked({ text, words }) {
  if (!words.length) return text
  const re = new RegExp(`(${words.map(escape).join('|')})`, 'gi')
  return text.split(re).map((part, i) =>
    i % 2 ? (
      <mark key={i} className="rounded-[0.2em] bg-v2-gold/25 px-0.5 text-inherit">
        {part}
      </mark>
    ) : (
      part
    ),
  )
}

// FAQ as "one big answer + a cloud of questions": the answer card shows one question at a time,
// the questions sit below as pills to tap. Typing in the search narrows the pills down
// (matches light up). If nothing matches, the question goes straight to WhatsApp.
function FaqFinder() {
  const [query, setQuery] = useState('')
  const [current, setCurrent] = useState(V2_FAQS[0].q)
  const [dir, setDir] = useState(1)
  const inputId = useId()

  const words = query.trim().toLowerCase().split(/\s+/).filter((w) => w.length > 1)
  const list = V2_FAQS.filter((f) => words.every((w) => `${f.q} ${f.a}`.toLowerCase().includes(w)))
  // If the open question is filtered out, show the first match
  const faq = list.find((f) => f.q === current) ?? list[0]
  const index = faq ? list.indexOf(faq) : -1

  const pick = (q) => {
    setDir(list.findIndex((f) => f.q === q) >= index ? 1 : -1)
    setCurrent(q)
  }
  const step = (s) => {
    setDir(s)
    setCurrent(list[(index + s + list.length) % list.length].q)
  }

  return (
    <div>
      {/* Search box */}
      <label htmlFor={inputId} className="sr-only">
        Search the questions
      </label>
      <div className="flex items-center gap-3 rounded-full border border-v2-line bg-v2-white py-1.5 pr-1.5 pl-5 shadow-v2-card transition focus-within:border-v2-gold focus-within:ring-4 focus-within:ring-v2-gold/15">
        <FaMagnifyingGlass className="size-4 shrink-0 text-v2-muted" />
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={V2_FAQ_HEADING.placeholder}
          className="min-w-0 flex-1 bg-transparent py-2 text-base outline-none placeholder:text-v2-muted/70 [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="grid size-9 shrink-0 place-items-center rounded-full bg-v2-mist text-v2-muted hover:text-v2-ink"
          >
            <FaXmark className="size-3.5" />
          </button>
        )}
      </div>

      {/* The answer card */}
      <div className="relative mt-6">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          {faq ? (
            <motion.article
              key={faq.q}
              custom={dir}
              variants={{
                enter: (d) => ({ opacity: 0, x: d * 30, filter: 'blur(6px)' }),
                center: { opacity: 1, x: 0, filter: 'blur(0px)' },
                exit: (d) => ({ opacity: 0, x: d * -30, filter: 'blur(6px)' }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
              className="relative flex min-h-[20rem] flex-col overflow-hidden rounded-[2rem] bg-v2-white p-6 shadow-v2-float sm:min-h-[19rem] sm:p-9"
            >
              {/* Big faint "?" in the corner */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-1 -bottom-16 font-v2-display text-[13rem] leading-none font-bold text-v2-gold/[0.08] select-none"
              >
                ?
              </span>

              <div className="relative flex items-center justify-between gap-4">
                <span className="rounded-full bg-v2-champagne px-3 py-1 text-xs font-semibold text-v2-gold-dark">
                  {GROUP_LABEL[faq.group]}
                </span>
                <span className="font-v2-display text-sm font-semibold text-v2-muted tabular-nums">
                  <span className="text-v2-ink">{String(index + 1).padStart(2, '0')}</span> / {String(list.length).padStart(2, '0')}
                </span>
              </div>

              <h3 className="relative mt-6 font-v2-display text-2xl leading-tight font-bold sm:text-3xl">
                <Marked text={faq.q} words={words} />
              </h3>
              <p className="relative mt-4 mb-8 leading-relaxed sm:text-lg text-v2-muted">
                <Marked text={faq.a} words={words} />
              </p>

              <div className="relative mt-auto flex items-center justify-between gap-4 border-t border-v2-line pt-5">
                <a
                  href={whatsappLink(askMessage(faq.q))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-v2-ink underline decoration-v2-gold decoration-2 underline-offset-4"
                >
                  <FaWhatsapp className="size-4 text-v2-gold" /> Ask a follow-up
                </a>
                {list.length > 1 && (
                  <div className="flex gap-2">
                    {[
                      [-1, FaArrowLeft, 'Previous question'],
                      [1, FaArrowRight, 'Next question'],
                    ].map(([s, Icon, label]) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => step(s)}
                        aria-label={label}
                        className="grid size-10 place-items-center rounded-full border border-v2-line transition duration-300 hover:border-v2-ink hover:bg-v2-ink hover:text-v2-white"
                      >
                        <Icon className="size-3.5" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ) : (
            // Nothing found: send the question itself on WhatsApp
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-[2rem] border border-dashed border-v2-gold/50 bg-v2-champagne/60 p-6 sm:p-9"
            >
              <p className="text-v2-ink/80">{V2_FAQ_HEADING.empty}</p>
              <p className="mt-3 rounded-xl bg-v2-white px-4 py-3 text-sm italic">“{query.trim()}”</p>
              <a
                href={whatsappLink(askMessage(query.trim()))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-v2-ink px-5 py-2.5 text-sm font-semibold text-v2-white transition hover:bg-v2-gold"
              >
                <FaWhatsapp className="size-4" /> {V2_FAQ_HEADING.askCta}
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Question cloud */}
      {list.length > 0 && (
        <>
          <p className="mt-8 text-sm font-semibold text-v2-muted">
            {words.length ? `${list.length} matching ${list.length === 1 ? 'question' : 'questions'}` : 'More questions'}
            <span className="font-normal sm:hidden"> · swipe →</span>
          </p>
          <LayoutGroup>
            <ul className="-mx-6 mt-3 flex snap-x gap-2 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              <AnimatePresence mode="popLayout" initial={false}>
                {list.map((f) => {
                  const on = f.q === faq?.q
                  return (
                    <motion.li
                      key={f.q}
                      layout
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    >
                      <button
                        type="button"
                        onClick={() => pick(f.q)}
                        aria-pressed={on}
                        className={`relative snap-start rounded-full border px-4 py-2 text-left text-sm font-medium whitespace-nowrap transition duration-300 hover:-translate-y-0.5 ${
                          on
                            ? 'border-v2-ink text-v2-white'
                            : 'border-v2-line bg-v2-white text-v2-ink hover:border-v2-gold hover:shadow-v2-card'
                        }`}
                      >
                        {on && (
                          <motion.span
                            layoutId="v2-faq-pill"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            className="absolute inset-0 rounded-full bg-v2-ink"
                          />
                        )}
                        <span className="relative">
                          <Marked text={f.q} words={words} />
                        </span>
                      </button>
                    </motion.li>
                  )
                })}
              </AnimatePresence>
            </ul>
          </LayoutGroup>
        </>
      )}
    </div>
  )
}

export default FaqFinder
