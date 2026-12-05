import { motion, useTransform } from 'motion/react'
import { FaMinus, FaPlus, FaWhatsapp } from 'react-icons/fa6'
import { whatsappLink } from '../../common/constants/siteInfo'
import { V3_OCCASIONS_HEAD, buildKit, kitMessage, rupees } from '../constants/occasionsContent'
import { COUNT, tearOf } from '../constants/ticketTimeline'

const pad = (n) => String(n).padStart(2, '0')
const clamp01 = (v) => Math.min(1, Math.max(0, v))

// Round "bites" cut out where the stub tears off (masks, so the paper really has holes)
const NOTCH = 13
const hole = (at) => `radial-gradient(circle ${NOTCH}px at ${at}, transparent ${NOTCH - 0.5}px, #000 ${NOTCH}px)`
const maskStyle = (a, b) => ({
  maskImage: `${hole(a)}, ${hole(b)}`,
  WebkitMaskImage: `${hole(a)}, ${hole(b)}`,
  maskComposite: 'intersect',
  WebkitMaskComposite: 'source-in',
})

// One event ticket: the main part (photo + occasion) and the stub (kit builder), joined by a
// perforation. While it waits in the stack it sits lower, smaller and slightly turned. When its
// turn comes it tears: the two parts pull apart, then the main part flies off and the stub drops.
function OccasionTicket({ occasion, index, progress, phone, active, count, setCount }) {
  // How deep in the stack (0 = on top), counting tickets above that have torn away
  const depth = useTransform(() => {
    const p = progress.get()
    let d = index
    for (let j = 0; j < index; j++) d -= tearOf(p, j)
    return Math.max(0, d)
  })
  const tear = useTransform(() => tearOf(progress.get(), index))
  const side = index % 2 ? 1 : -1

  const y = useTransform(() => depth.get() * 16)
  const scale = useTransform(() => 1 - depth.get() * 0.045)
  const rotate = useTransform(() => side * depth.get() * 1.6)
  const stackOpacity = useTransform(() => clamp01(3.2 - depth.get()))

  // Tear: pull apart (a), then fly (b)
  const a = () => clamp01(tear.get() / 0.25)
  const b = () => clamp01((tear.get() - 0.2) / 0.8)
  const vw = () => window.innerWidth
  const vh = () => window.innerHeight
  const mainX = useTransform(() => (phone ? 0 : -a() * 10 - b() * vw() * 0.75))
  const mainY = useTransform(() => (phone ? -a() * 8 - b() * vh() * 0.9 : -b() * 140))
  const mainR = useTransform(() => (phone ? -b() * 8 : -a() * 2 - b() * 14))
  const stubX = useTransform(() => (phone ? 0 : a() * 14 + b() * 120))
  const stubY = useTransform(() => (phone ? a() * 10 + b() * vh() * 0.9 : b() * vh() * 0.9))
  const stubR = useTransform(() => (phone ? b() * 10 : a() * 4 + b() * 28))
  const partOpacity = useTransform(() => 1 - clamp01((tear.get() - 0.7) / 0.3))

  const kit = buildKit(occasion, count)

  return (
    <motion.div
      style={{ y, scale, rotate, opacity: stackOpacity, zIndex: COUNT - index }}
      inert={!active}
      aria-hidden={!active}
      className="[grid-area:1/1] w-full max-w-[60rem] origin-top"
    >
      <div className="grid drop-shadow-[0_18px_28px_rgb(60_45_20/0.16)] md:grid-cols-[minmax(0,1fr)_17.5rem]">
        {/* Main part */}
        <motion.article
          style={{
            x: mainX,
            y: mainY,
            rotate: mainR,
            opacity: partOpacity,
            ...(phone ? maskStyle('0 100%', '100% 100%') : maskStyle('100% 0', '100% 100%')),
          }}
          className="grid overflow-hidden rounded-t-2xl bg-v3-porcelain md:grid-cols-[44%_minmax(0,1fr)] md:rounded-t-none md:rounded-l-2xl"
        >
          <img
            src={occasion.image}
            alt={occasion.alt}
            draggable={false}
            className="h-[19svh] w-full object-cover sm:h-56 md:h-full md:min-h-[min(24rem,46svh)]"
          />
          <div className="flex flex-col p-4 sm:p-7 lg:p-8">
            <div className="flex items-center justify-between text-[0.6rem] font-semibold tracking-[0.22em] text-v3-ink uppercase sm:text-[0.68rem]">
              <span>{V3_OCCASIONS_HEAD.admit}</span>
              <span className="text-v3-brass">
                {V3_OCCASIONS_HEAD.ticket} No. {pad(index + 1)}
              </span>
            </div>
            <h3 className="mt-2 text-[1.7rem] leading-[1.05] sm:mt-6 sm:text-4xl lg:text-5xl">{occasion.title}</h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-v3-ink/80 sm:mt-3 sm:line-clamp-none sm:text-base">
              {occasion.text}
            </p>
            <div className="mt-auto hidden items-end justify-between gap-4 pt-6 sm:flex">
              <p className="text-xs font-semibold tracking-wide text-v3-ink/70">{V3_OCCASIONS_HEAD.issuer}</p>
              {/* decorative barcode */}
              <span
                aria-hidden="true"
                className="h-9 w-28 bg-[repeating-linear-gradient(90deg,var(--color-v3-ink)_0_2px,transparent_2px_4px,var(--color-v3-ink)_4px_5px,transparent_5px_8px,var(--color-v3-ink)_8px_11px,transparent_11px_13px)] opacity-80"
              />
            </div>
          </div>
        </motion.article>

        {/* Stub: kit builder */}
        <motion.aside
          aria-label={`${occasion.title} kit`}
          style={{
            x: stubX,
            y: stubY,
            rotate: stubR,
            opacity: partOpacity,
            ...(phone ? maskStyle('0 0', '100% 0') : maskStyle('0 0', '0 100%')),
          }}
          className="flex flex-col gap-3 rounded-b-2xl border-t-2 border-dashed border-v3-ink/20 bg-[#f3eee3] p-4 sm:p-6 md:rounded-r-2xl md:rounded-bl-none md:border-t-0 md:border-l-2"
        >
          <Counter occasion={occasion} count={count} setCount={setCount} />

          <div>
            <p className="text-[0.62rem] font-semibold tracking-[0.2em] text-v3-ink uppercase">{V3_OCCASIONS_HEAD.kit}</p>
            <ul className="mt-1.5 space-y-1 text-sm text-v3-ink">
              {kit.lines.map((l) => (
                <li key={l.name} className="flex gap-2">
                  <span className="w-9 shrink-0 font-semibold text-v3-brass tabular-nums">{l.qty}×</span>
                  <span className="leading-snug">
                    {l.name}
                    {!l.price && <span className="text-v3-ink/60"> · {V3_OCCASIONS_HEAD.onRequest}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto flex items-end justify-between gap-3 border-t border-v3-ink/15 pt-3">
            <div>
              <p className="text-[0.62rem] font-semibold tracking-[0.2em] text-v3-ink uppercase">{V3_OCCASIONS_HEAD.total}</p>
              <p className="font-v3-display text-3xl leading-none whitespace-nowrap text-v3-ink tabular-nums">≈ {rupees(kit.total)}</p>
            </div>
            <a
              href={whatsappLink(kitMessage(occasion, count, kit))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-v3-ink px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-v3-porcelain transition hover:bg-v3-brass"
            >
              <FaWhatsapp className="size-4 text-[#25d366]" />
              {V3_OCCASIONS_HEAD.cta}
            </a>
          </div>
          <p className="-mt-1 hidden text-[0.7rem] text-v3-ink/60 italic sm:block">{V3_OCCASIONS_HEAD.note}</p>
        </motion.aside>
      </div>
    </motion.div>
  )
}

// "How many?": − / + buttons and a slider
function Counter({ occasion, count, setCount }) {
  const { min, max, label, unit } = occasion.count
  const step = count >= 50 ? 5 : 1
  const set = (n) => setCount(Math.min(max, Math.max(min, n)))
  const id = `count-${occasion.id}`
  return (
    <div>
      <label htmlFor={id} className="text-[0.62rem] font-semibold tracking-[0.2em] text-v3-ink uppercase">
        {label}
      </label>
      <div className="mt-1.5 flex items-center gap-3">
        <button
          type="button"
          onClick={() => set(count - step)}
          aria-label={`Fewer ${unit}`}
          className="grid size-8 shrink-0 place-items-center rounded-full border border-v3-ink/20 transition hover:border-v3-brass hover:text-v3-brass"
        >
          <FaMinus className="size-3" />
        </button>
        <p className="min-w-[3ch] text-center font-v3-display text-3xl leading-none tabular-nums" aria-live="polite">
          {count}
        </p>
        <button
          type="button"
          onClick={() => set(count + step)}
          aria-label={`More ${unit}`}
          className="grid size-8 shrink-0 place-items-center rounded-full border border-v3-ink/20 transition hover:border-v3-brass hover:text-v3-brass"
        >
          <FaPlus className="size-3" />
        </button>
        <span className="text-sm text-v3-ink/70">{unit}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={count}
        onChange={(e) => set(Number(e.target.value))}
        className="mt-2 hidden w-full accent-v3-brass sm:block"
      />
    </div>
  )
}

export default OccasionTicket
