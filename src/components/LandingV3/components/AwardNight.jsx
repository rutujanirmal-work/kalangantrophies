import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { FaPhone, FaWhatsapp } from 'react-icons/fa6'
import GoldDust from '../../common/animations/GoldDust'
import { SITE_INFO, whatsappLink } from '../../common/constants/siteInfo'
import { V3_AWARD, awardMessage } from '../constants/closingContent'
import { useSharedName } from '../hooks/useSharedName'

// Brass for the envelope
const BRASS = 'linear-gradient(160deg, #d8b46a, #a8792c 55%, #7d5a1c)'
const BRASS_DARK = 'linear-gradient(160deg, #8a6420, #5c4114)'

// Section 8: the closing call to action. A dark stage: a spotlight comes up on a trophy, and a card
// slides out of a brass envelope with the name typed in the engraving studio ("And the award goes
// to… Rahul Patil"). The name can be changed here too; the WhatsApp button sends it to the shop.
function AwardNight() {
  const section = useRef(null)
  const reduce = useReducedMotion()
  const [name, setName] = useSharedName()

  const { scrollYProgress } = useScroll({ target: section, offset: ['start 80%', 'center 55%'] })
  const reveal = useSpring(scrollYProgress, { stiffness: 80, damping: 22, mass: 0.6 })
  const p = () => (reduce ? 1 : reveal.get())
  const beam = useTransform(() => 0.15 + 0.85 * p())
  const cardY = useTransform(() => `${(1 - p()) * 72}%`)
  const trophyGlow = useTransform(() => `brightness(${0.45 + 0.55 * p()})`)

  return (
    <section id="order" ref={section} aria-labelledby="award-title" className="px-3 pb-6 sm:px-6">
      <div className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(ellipse_at_50%_0%,#2a241b,#12100d_70%)] text-v3-porcelain">
        <div className="relative mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-x-12 gap-y-8 px-6 py-16 sm:py-24 lg:grid-cols-2 lg:px-10">
          {/* Heading */}
          <div className="text-center lg:col-start-2 lg:row-start-1 lg:self-end lg:text-left">
            <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.2em] text-v3-brass-light uppercase lg:justify-start">
              <span className="h-px w-8 bg-v3-brass-light" />
              {V3_AWARD.eyebrow}
            </p>
            <h2 id="award-title" className="mt-3 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.2rem]">
              {V3_AWARD.title} <em className="text-v3-brass-light">{V3_AWARD.highlight}</em>
            </h2>
          </div>

          {/* The trophy under a spotlight */}
          <div aria-hidden="true" className="relative mx-auto w-full max-w-sm select-none lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-md">
            <motion.div style={{ opacity: beam }} className="absolute inset-x-[-20%] -top-24 bottom-[6%] sm:-top-32">
              <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(255_244_214/0.5),rgb(255_236_190/0.12)_70%,transparent)] [clip-path:polygon(44%_0,56%_0,100%_100%,0_100%)]" />
              <GoldDust originX={0.5} spread={0.2} count={45} className="absolute inset-0 size-full" />
            </motion.div>
            <div className="relative px-[14%] pt-10">
              <motion.img
                src={V3_AWARD.trophy}
                alt=""
                draggable={false}
                style={{ filter: trophyGlow }}
                className="relative z-10 mx-auto w-full drop-shadow-[0_24px_30px_rgb(0_0_0/0.55)]"
              />
              {/* pool of light on the floor */}
              <motion.span
                style={{ opacity: beam }}
                className="absolute inset-x-0 bottom-[-4%] h-[12%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(255_236_190/0.4),transparent)]"
              />
            </div>
          </div>

          {/* Envelope, card and the ways to order */}
          <div className="lg:col-start-2 lg:row-start-2 lg:self-start">
            <div className="relative mx-auto max-w-md overflow-hidden pt-4 lg:mx-0">
              {/* back of the envelope */}
              <span aria-hidden="true" style={{ backgroundImage: BRASS_DARK }} className="absolute inset-x-0 bottom-0 h-28 rounded-b-lg" />
              {/* the card */}
              <motion.div
                style={{ y: cardY }}
                className="relative z-10 mx-5 mb-12 rounded-md bg-v3-porcelain px-5 pt-5 pb-20 text-center text-v3-ink shadow-[0_-10px_30px_-10px_rgb(0_0_0/0.4)] sm:mx-7"
              >
                <p className="text-[0.65rem] font-semibold tracking-[0.25em] text-v3-brass uppercase">{V3_AWARD.envelope}</p>
                <label htmlFor="award-name" className="sr-only">
                  {V3_AWARD.label}
                </label>
                <input
                  id="award-name"
                  value={name}
                  maxLength={V3_AWARD.max}
                  placeholder={V3_AWARD.placeholder}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="off"
                  spellCheck={false}
                  className="mt-2 w-full border-b border-dashed border-v3-brass/50 bg-transparent pb-1 text-center font-v3-display text-[2.1rem] leading-tight text-[#7d5a1c] outline-none placeholder:text-v3-ink/30 focus:border-v3-brass sm:text-[2.6rem]"
                />
                <p className="mt-2 text-xs text-v3-muted">{V3_AWARD.sub}</p>
              </motion.div>
              {/* front pocket of the envelope */}
              <span
                aria-hidden="true"
                style={{ backgroundImage: BRASS }}
                className="absolute inset-x-0 bottom-0 z-20 h-28 rounded-b-lg shadow-[0_-4px_10px_-6px_rgb(0_0_0/0.5)] [clip-path:polygon(0_0,50%_42%,100%_0,100%_100%,0_100%)]"
              />
            </div>

            <p className="mx-auto mt-6 max-w-md text-center text-sm leading-relaxed text-v3-porcelain/70 lg:mx-0 lg:text-left">{V3_AWARD.text}</p>
            <div className="mx-auto mt-5 flex max-w-md flex-col gap-3 sm:flex-row lg:mx-0">
              <a
                href={whatsappLink(awardMessage(name))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-v3-brass-light whitespace-nowrap px-5 py-3 text-sm font-semibold text-v3-ink transition hover:bg-v3-porcelain"
              >
                <FaWhatsapp className="size-4" />
                {V3_AWARD.whatsapp}
              </a>
              <a
                href={SITE_INFO.phones[0].href}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-v3-porcelain/25 whitespace-nowrap px-5 py-3 text-sm font-semibold transition hover:border-v3-brass-light"
              >
                <FaPhone className="size-3 text-v3-brass-light" />
                {V3_AWARD.call} {SITE_INFO.phones[0].display}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AwardNight
