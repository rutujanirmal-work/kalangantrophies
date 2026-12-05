import { lazy, Suspense, useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { FaWhatsapp } from 'react-icons/fa6'
import { whatsappLink } from '../../common/constants/siteInfo'
import { V3_CAST, castMessage } from '../constants/engraveContent'
import { useSharedName } from '../hooks/useSharedName'

// three.js is big, so the 3D scene loads only when this section gets close to the screen
const GoldNameScene = lazy(() => import('./GoldNameScene'))
const EASE = [0.22, 1, 0.36, 1]

// Section 2: the visitor's name as solid 3D gold letters on a marble slab. The sample name drops
// in when the section comes into view; typing drops new letters, deleting flies them away,
// tapping a letter makes it jump. The name can then be sent on WhatsApp.
function EngraveStudio() {
  const stage = useRef(null)
  const near = useInView(stage, { once: true, margin: '600px 0px' })
  const visible = useInView(stage, { amount: 0.1 })
  const started = useInView(stage, { once: true, amount: 0.5 })
  const [name, setName] = useSharedName()

  return (
    <section aria-labelledby="cast-title" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      {/* Phone: info → 3D → controls. Desktop: info + controls on the left (40%), 3D on the right (60%). */}
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-y-6 px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-x-10 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="lg:col-start-1 lg:row-start-1 lg:self-end"
        >
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-v3-brass uppercase">
            <span className="h-px w-8 bg-v3-brass" />
            {V3_CAST.eyebrow}
          </p>
          <h2 id="cast-title" className="mt-3 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.2rem]">
            {V3_CAST.title} <em className="text-v3-brass">{V3_CAST.highlight}</em>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-v3-muted sm:text-base">{V3_CAST.intro}</p>
        </motion.div>

        {/* The 3D stage */}
        <div
          ref={stage}
          className="relative -mx-6 h-[40svh] min-w-0 min-h-[17rem] bg-[radial-gradient(60%_55%_at_50%_55%,var(--color-v3-porcelain),transparent_70%)] sm:h-[55svh] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:h-[min(70svh,36rem)] lg:self-center"
        >
          {near && (
            <Suspense
              fallback={
                <p className="absolute inset-0 grid place-items-center font-v3-display text-xl text-v3-muted italic">
                  {V3_CAST.loading}
                </p>
              }
            >
              <GoldNameScene name={started ? name : ''} active={visible} />
            </Suspense>
          )}
          <p className="pointer-events-none absolute inset-x-0 bottom-2 text-center text-xs text-v3-muted">
            {V3_CAST.hint}
          </p>
        </div>

        {/* Type a name, try an example, send it */}
        <div className="flex flex-col items-center gap-4 lg:col-start-1 lg:row-start-2 lg:items-start lg:self-start">
          <label htmlFor="cast-name" className="sr-only">
            {V3_CAST.label}
          </label>
          <input
            id="cast-name"
            value={name}
            maxLength={V3_CAST.max}
            placeholder={V3_CAST.placeholder}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => setName(e.target.value)}
            className="w-full max-w-md border-b border-v3-ink/20 bg-transparent pb-2 text-center font-v3-display text-3xl caret-v3-brass outline-none transition placeholder:text-v3-muted/50 focus:border-v3-brass sm:text-4xl lg:text-left"
          />
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm lg:justify-start">
            <span className="text-v3-muted">{V3_CAST.examplesLabel}:</span>
            {V3_CAST.examples.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setName(ex)}
                aria-pressed={name === ex}
                className="rounded-full border border-v3-ink/15 px-3.5 py-1.5 font-semibold transition hover:border-v3-brass hover:text-v3-brass aria-pressed:border-v3-ink aria-pressed:bg-v3-ink aria-pressed:text-v3-porcelain"
              >
                {ex}
              </button>
            ))}
          </div>
          <a
            href={whatsappLink(castMessage(name))}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-2 inline-flex items-center gap-2.5 rounded-full bg-v3-ink px-5 py-3 text-sm font-semibold text-v3-porcelain transition hover:bg-v3-brass"
          >
            <FaWhatsapp className="size-4 text-[#25d366] transition group-hover:text-v3-porcelain" />
            {V3_CAST.cta}
          </a>
        </div>
      </div>
    </section>
  )
}

export default EngraveStudio
