import { useState } from 'react'
import { motion } from 'motion/react'
import { FaArrowRight, FaLocationDot, FaPhone, FaWhatsapp } from 'react-icons/fa6'
import { EASE_LUXE } from '../../common/animations/variants'
import { SITE_INFO, whatsappLink } from '../../common/constants/siteInfo'
import { formatTime, getOpenStatus, getShopDayIndex } from '../../common/utils/businessHours'
import { DAY_NAMES, DIRECTIONS_URL, MAP_EMBED_URL, VISIT_HEADING, WEEK_ORDER } from '../constants/faqVisitContent'

// Map (dark-styled, lazy-loaded), live open/closed status, weekly hours with today
// highlighted, address + directions, call and WhatsApp.
function VisitCard() {
  const [status] = useState(() => getOpenStatus())
  const [today] = useState(() => getShopDayIndex())
  const mainPhone = SITE_INFO.phones[0]

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: EASE_LUXE }}
      className="border-hairline overflow-hidden rounded-[2rem] bg-noir-900 shadow-card"
    >
      {/* Map: inverted colours so it matches the dark theme */}
      <div className="relative h-56 sm:h-64">
        <iframe
          title={`Map: ${SITE_INFO.name}, ${SITE_INFO.address.short}`}
          src={MAP_EMBED_URL}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="size-full border-0 [filter:invert(0.92)_hue-rotate(180deg)_saturate(0.6)_brightness(0.9)]"
        />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-noir-900 to-transparent" />
        <span
          className={`absolute top-4 left-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold backdrop-blur-md ${
            status.isOpen ? 'bg-emerald-950/80 text-emerald-300' : 'bg-noir-950/80 text-noir-300'
          }`}
        >
          <span className="relative flex size-2">
            {status.isOpen && (
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            )}
            <span className={`relative inline-flex size-2 rounded-full ${status.isOpen ? 'bg-emerald-400' : 'bg-noir-500'}`} />
          </span>
          {status.text}
        </span>
      </div>

      <div className="p-6 sm:p-8">
        <p className="label text-[0.65rem] text-gold-500">{VISIT_HEADING.label}</p>
        <h3 className="mt-2 text-2xl text-ivory-50 sm:text-3xl">{VISIT_HEADING.title}</h3>

        <a
          href={SITE_INFO.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex gap-3 text-sm leading-relaxed text-noir-300 transition hover:text-ivory-50"
        >
          <FaLocationDot className="mt-1 size-4 shrink-0 text-gold-500" />
          <span>
            {SITE_INFO.address.line1}, {SITE_INFO.address.line2}, {SITE_INFO.address.city}
          </span>
        </a>

        {/* Weekly hours, today highlighted */}
        <div className="mt-6">
          <p className="label text-[0.6rem] text-noir-500">{VISIT_HEADING.hoursLabel}</p>
          <ul className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
            {WEEK_ORDER.map((day) => {
              const hours = SITE_INFO.hoursByDay[day]
              const isToday = day === today
              return (
                <li
                  key={day}
                  className={`flex justify-between rounded-lg px-2 py-1 ${isToday ? 'bg-gold-500/10 text-gold-300' : 'text-noir-300'}`}
                >
                  <span className={isToday ? 'font-semibold' : ''}>
                    {DAY_NAMES[day].slice(0, 3)}
                    {isToday && <span className="ml-1.5 text-[0.65rem] tracking-wide uppercase">Today</span>}
                  </span>
                  <span>
                    {formatTime(hours.open)} – {formatTime(hours.close)}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold-metal group inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-noir-950 transition duration-500 ease-luxe hover:-translate-y-0.5"
          >
            {VISIT_HEADING.directions}
            <FaArrowRight className="size-3 transition group-hover:translate-x-0.5" />
          </a>
          <a
            href={mainPhone.href}
            aria-label={`Call ${mainPhone.display}`}
            className="border-hairline inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-gold-300 transition hover:bg-gold-500/10"
          >
            <FaPhone className="size-3.5" /> Call
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="border-hairline inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-gold-300 transition hover:bg-gold-500/10"
          >
            <FaWhatsapp className="size-4" /> WhatsApp
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default VisitCard
