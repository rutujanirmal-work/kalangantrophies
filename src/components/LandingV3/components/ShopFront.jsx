import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { FaArrowRight, FaLocationDot, FaPhone, FaWhatsapp } from 'react-icons/fa6'
import { SITE_INFO, whatsappLink } from '../../common/constants/siteInfo'
import { getOpenStatus, getShopDayIndex } from '../../common/utils/businessHours'
import { DIRECTIONS_URL, V3_VISIT, V3_WINDOW } from '../constants/visitContent'

// Corrugated steel of a rolling shutter
const SHUTTER = 'repeating-linear-gradient(180deg, #c9c4ba 0 7px, #9d988e 7px 8px, #e2ddd3 8px 13px, #b3aea4 13px 14px)'
// Striped awning
const AWNING = 'repeating-linear-gradient(90deg, #a8792c 0 44px, #f6f0e2 44px 88px)'

// Left: address, hours (with a live open/closed status) and ways to reach us. Right: the shop
// front, a signboard, an awning and a window full of trophies. The rolling shutter goes up as the
// shop front scrolls into view (only part-way when the shop is closed, with the opening time
// painted on it). On phone and tablet the shop front comes first.
function ShopFront() {
  const front = useRef(null)
  const reduce = useReducedMotion()
  const [now, setNow] = useState(() => ({ day: getShopDayIndex(), status: getOpenStatus() }))
  useEffect(() => {
    const t = setInterval(() => setNow({ day: getShopDayIndex(), status: getOpenStatus() }), 60_000)
    return () => clearInterval(t)
  }, [])
  const open = now.status.isOpen

  const { scrollYProgress } = useScroll({ target: front, offset: ['start 85%', 'center 55%'] })
  const lift = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.6 })
  const shutterY = useTransform(() => `${-(reduce ? 1 : lift.get()) * (open ? 100 : 58)}%`)

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="text-center">
        <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.2em] text-v3-brass uppercase">
          <span className="h-px w-8 bg-v3-brass" />
          {V3_VISIT.eyebrow}
          <span className="h-px w-8 bg-v3-brass" />
        </p>
        <h2 className="mt-2 text-[2.2rem] leading-[1.05] sm:text-5xl lg:text-[3.2rem]">
          {V3_VISIT.title} <em className="text-v3-brass">{V3_VISIT.highlight}</em>
        </h2>
      </div>

      <div className="mt-10 grid items-center gap-6 sm:mt-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
        {/* The shop front (an illustration) */}
        <div ref={front} aria-hidden="true" className="select-none lg:order-last">
          {/* signboard */}
          <div className="relative rounded-t-2xl border-[3px] border-b-0 border-[#b4852f] bg-[linear-gradient(160deg,#2a2620,#14120f)] px-4 py-4 text-center sm:py-5">
            <p className="bg-[linear-gradient(180deg,#f8e7b0,#d6a94f_55%,#a8792c)] bg-clip-text font-v3-display text-[1.7rem] leading-none text-transparent sm:text-5xl">
              {SITE_INFO.name}
            </p>
            <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 text-[0.65rem] font-semibold tracking-[0.2em] text-[#d6a94f]/80 uppercase sm:text-xs">
              <span lang="mr" className="text-sm tracking-normal normal-case sm:text-base">
                {SITE_INFO.marathiName}
              </span>
              <span className="hidden sm:inline">·</span>
              <span>{V3_VISIT.signSub}</span>
            </p>
          </div>
          {/* awning with a scalloped edge */}
          <div style={{ backgroundImage: AWNING }} className="h-7 shadow-[0_6px_10px_-4px_rgb(40_30_10/0.4)] sm:h-9" />
          <div className="h-3.5 bg-[radial-gradient(circle_at_50%_0,#a8792c_68%,transparent_70%)] bg-[size:44px_14px] bg-repeat-x" />

          {/* wall with the window */}
          <div className="bg-[#e9e2d3] bg-[linear-gradient(rgb(120_100_70/0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(120_100_70/0.06)_1px,transparent_1px)] bg-[size:100%_22px,44px_22px] px-3 pt-3 pb-4 sm:px-6 sm:pt-4 sm:pb-6">
            <div className="relative overflow-hidden rounded-md">
              {/* window */}
              <div className="relative aspect-[16/11] overflow-hidden rounded-sm border-4 border-[#b4852f] bg-[radial-gradient(ellipse_at_50%_0%,#fff3d6,#f1dfb8_45%,#c9ab78)]">
                {/* spotlights */}
                {[20, 50, 80].map((x) => (
                  <span
                    key={x}
                    style={{ left: `${x}%` }}
                    className="absolute top-0 h-full w-1/3 -translate-x-1/2 bg-[linear-gradient(180deg,rgb(255_250_230/0.8),transparent_75%)] [clip-path:polygon(42%_0,58%_0,100%_100%,0_100%)]"
                  />
                ))}
                {/* trophies on a glass shelf */}
                <div className="absolute inset-x-[6%] top-[14%] bottom-[16%] flex items-end justify-around">
                  {/* all four the same height, each in its own quarter, so none is cut off */}
                  {V3_WINDOW.map((src) => (
                    <img
                      key={src}
                      src={src}
                      alt=""
                      draggable={false}
                      className="h-[80%] w-[23%] object-contain object-bottom drop-shadow-[0_10px_8px_rgb(60_40_10/0.35)]"
                    />
                  ))}
                </div>
                <span className="absolute inset-x-[3%] bottom-[13%] h-2 rounded-sm bg-[linear-gradient(180deg,rgb(255_255_255/0.85),rgb(200_220_220/0.5))] shadow-[0_6px_10px_-4px_rgb(60_40_10/0.4)]" />
                {/* glass reflection */}
                <span className="absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgb(255_255_255/0.35)_38%,transparent_46%,transparent_60%,rgb(255_255_255/0.2)_64%,transparent_70%)]" />
              </div>

              {/* rolling shutter */}
              <motion.div
                style={{ y: shutterY, backgroundImage: SHUTTER }}
                className="absolute inset-0 shadow-[0_8px_14px_rgb(0_0_0/0.35)]"
              >
                <span className="absolute inset-x-0 bottom-0 h-3 bg-[linear-gradient(180deg,#8d887e,#5f5b53)]" />
                <span className="absolute bottom-3 left-1/2 h-2 w-14 -translate-x-1/2 rounded-b-md bg-[#5f5b53]" />
                {!open && (
                  <p className="absolute inset-x-0 bottom-[8%] text-center font-v3-display text-lg text-[#3b3933]/80 sm:text-3xl">
                    {now.status.text}
                  </p>
                )}
              </motion.div>
            </div>
          </div>
          {/* footpath */}
          <div className="h-3 rounded-b-xl bg-[linear-gradient(180deg,#cfc6b4,#b9af9b)] sm:h-4" />
        </div>

        {/* Address, hours, reach us */}
        <div className="grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-1">
          <div className="rounded-2xl border border-v3-stone bg-v3-porcelain p-5 shadow-v3-soft">
            <p className="text-xs font-semibold tracking-[0.18em] text-v3-brass uppercase">{V3_VISIT.address}</p>
            <address className="mt-2 flex gap-2.5 text-[0.95rem] leading-relaxed text-v3-ink not-italic">
              <FaLocationDot className="mt-1 size-3.5 shrink-0 text-v3-brass" />
              <span>
                {SITE_INFO.address.line1}, {SITE_INFO.address.line2}, {SITE_INFO.address.city}
              </span>
            </address>
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-v3-ink underline-offset-4 hover:text-v3-brass hover:underline"
            >
              {V3_VISIT.directions}
              <FaArrowRight className="size-3" />
            </a>
          </div>

          <div className="rounded-2xl border border-v3-stone bg-v3-porcelain p-5 shadow-v3-soft">
            <p className="flex items-center justify-between text-xs font-semibold tracking-[0.18em] text-v3-brass uppercase">
              {V3_VISIT.hours}
              <span
                className={`flex items-center gap-1.5 tracking-normal normal-case ${open ? 'text-emerald-700' : 'text-v3-ink/60'}`}
              >
                <span className={`size-2 rounded-full ${open ? 'bg-emerald-500' : 'bg-v3-ink/40'}`} />
                {open ? V3_VISIT.open : V3_VISIT.closed}
              </span>
            </p>
            <ul className="mt-2 divide-y divide-v3-ink/10">
              {SITE_INFO.hours.map((row) => {
                // Sunday is its own row; every other day is in "Mon – Sat"
                const today = row.days === 'Sunday' ? now.day === 0 : now.day !== 0
                return (
                  <li key={row.days} className="flex items-center justify-between gap-3 py-2 text-[0.95rem]">
                    <span className="flex items-center gap-2 font-semibold whitespace-nowrap text-v3-ink">
                      {row.days}
                      {today && (
                        <span className="rounded-full bg-v3-ink px-2 py-0.5 text-[0.6rem] font-bold tracking-wide text-v3-porcelain uppercase">
                          {V3_VISIT.today}
                        </span>
                      )}
                    </span>
                    <span className="whitespace-nowrap text-v3-ink/80 tabular-nums">{row.time}</span>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="rounded-2xl border border-v3-stone bg-v3-porcelain p-5 shadow-v3-soft md:col-span-2 lg:col-span-1">
            <p className="text-xs font-semibold tracking-[0.18em] text-v3-brass uppercase">{V3_VISIT.reach}</p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-v3-ink px-4 py-2.5 text-sm font-semibold text-v3-porcelain transition hover:bg-v3-brass"
              >
                <FaWhatsapp className="size-4 text-[#25d366]" />
                {V3_VISIT.whatsapp} {SITE_INFO.phones[0].display}
              </a>
              <a
                href={SITE_INFO.phones[1].href}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-v3-ink/15 px-4 py-2.5 text-sm font-semibold text-v3-ink transition hover:border-v3-brass"
              >
                <FaPhone className="size-3 text-v3-brass" />
                {V3_VISIT.call} {SITE_INFO.phones[1].display}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShopFront
