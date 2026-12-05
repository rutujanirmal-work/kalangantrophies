import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { FaArrowRight, FaLocationDot, FaPhone } from 'react-icons/fa6'
import { SITE_INFO } from '../../common/constants/siteInfo'
import { formatTime, getOpenStatus, getShopDayIndex, getShopMinutes, toMinutes } from '../../common/utils/businessHours'
import { CHART_END, CHART_START, V2_DIRECTIONS_URL, V2_VISIT, WEEK } from '../constants/faqContent'

const pct = (min) => `${((min - CHART_START) / (CHART_END - CHART_START)) * 100}%`

// "Visit us" card: live open/closed status and a week chart of opening hours.
// Each day is a bar; today is gold with a "now" line. Tap a day to read its hours.
function VisitPanel() {
  const [now, setNow] = useState(() => ({ day: getShopDayIndex(), min: getShopMinutes(), status: getOpenStatus() }))
  const [picked, setPicked] = useState(now.day)

  // Keep the status and the "now" line current while the page is open
  useEffect(() => {
    const t = setInterval(() => setNow({ day: getShopDayIndex(), min: getShopMinutes(), status: getOpenStatus() }), 60_000)
    return () => clearInterval(t)
  }, [])

  const pickedDay = WEEK.find((w) => w.day === picked)
  const pickedHours = SITE_INFO.hoursByDay[picked]
  const showNow = now.min >= CHART_START && now.min <= CHART_END

  return (
    <div className="rounded-[2rem] bg-v2-ink p-6 text-v2-white sm:p-8">
      <p
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
          now.status.isOpen ? 'bg-emerald-500/15 text-emerald-300' : 'bg-v2-white/10 text-v2-white/70'
        }`}
      >
        <span className="relative flex size-2">
          {now.status.isOpen && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-75" />}
          <span className={`relative size-2 rounded-full ${now.status.isOpen ? 'bg-emerald-400' : 'bg-v2-white/50'}`} />
        </span>
        {now.status.text}
      </p>

      <p className="mt-6 text-sm font-semibold tracking-wider text-v2-gold uppercase">{V2_VISIT.eyebrow}</p>
      <h3 className="mt-2 font-v2-display text-3xl leading-tight font-bold">{V2_VISIT.title}</h3>
      <p className="mt-4 flex gap-3 text-sm leading-relaxed text-v2-white/70">
        <FaLocationDot className="mt-1 size-3.5 shrink-0 text-v2-gold" />
        <span>
          {SITE_INFO.address.line1}, {SITE_INFO.address.line2}, {SITE_INFO.address.city}
        </span>
      </p>

      {/* Week chart */}
      <div className="mt-8">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-sm font-semibold">{V2_VISIT.hoursLabel}</p>
          <p aria-live="polite" className="text-sm text-v2-white/70">
            <span className="font-semibold text-v2-white">{pickedDay.name}</span> · {formatTime(pickedHours.open)} –{' '}
            {formatTime(pickedHours.close)}
          </p>
        </div>

        <div className="mt-4 space-y-1.5" role="group" aria-label={V2_VISIT.hoursHint}>
          {WEEK.map((w, i) => {
            const h = SITE_INFO.hoursByDay[w.day]
            const isToday = w.day === now.day
            const isPicked = w.day === picked
            return (
              <button
                key={w.day}
                type="button"
                onClick={() => setPicked(w.day)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setPicked(w.day)}
                aria-pressed={isPicked}
                aria-label={`${w.name}: ${formatTime(h.open)} to ${formatTime(h.close)}`}
                className={`flex w-full items-center gap-3 rounded-lg px-2 py-1.5 transition-colors ${isPicked ? 'bg-v2-white/[0.07]' : ''}`}
              >
                <span className={`w-9 text-left text-xs font-semibold ${isToday ? 'text-v2-gold' : 'text-v2-white/55'}`}>
                  {isToday ? 'Today' : w.short}
                </span>
                <span className="relative h-2.5 flex-1 rounded-full bg-v2-white/[0.06]">
                  <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 + i * 0.07 }}
                    style={{ left: pct(toMinutes(h.open)), right: `calc(100% - ${pct(toMinutes(h.close))})` }}
                    className={`absolute inset-y-0 origin-left rounded-full ${isToday ? 'bg-v2-gold' : 'bg-v2-white/25'}`}
                  />
                  {isToday && showNow && (
                    <span
                      aria-hidden="true"
                      style={{ left: pct(now.min) }}
                      className="absolute -inset-y-1.5 w-0.5 -translate-x-1/2 rounded-full bg-v2-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                    />
                  )}
                </span>
              </button>
            )
          })}
        </div>
        <div className="mt-2 mr-2 ml-14 h-3 text-[0.65rem] text-v2-white/40" aria-hidden="true">
          <div className="relative size-full">
            {[8, 12, 16, 20].map((h) => (
              <span key={h} style={{ left: pct(h * 60) }} className="absolute -translate-x-1/2 whitespace-nowrap">
                {formatTime(`${h}:00`)}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={V2_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full bg-v2-gold py-2 pr-2 pl-5 font-semibold"
        >
          {V2_VISIT.directions}
          <span className="grid size-8 place-items-center rounded-full bg-v2-white text-v2-ink transition duration-300 group-hover:translate-x-1">
            <FaArrowRight className="size-3" />
          </span>
        </a>
        <a
          href={SITE_INFO.phones[0].href}
          className="inline-flex items-center gap-2 rounded-full border border-v2-white/20 px-5 py-2.5 font-semibold transition hover:border-v2-white"
        >
          <FaPhone className="size-3.5 text-v2-gold" /> {V2_VISIT.call}
        </a>
      </div>
    </div>
  )
}

export default VisitPanel
