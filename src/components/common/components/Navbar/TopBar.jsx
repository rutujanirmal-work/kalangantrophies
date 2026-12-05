import { useState } from 'react'
import { FaLocationDot, FaPhone, FaStar } from 'react-icons/fa6'
import { SITE_INFO } from '../../constants/siteInfo'
import { getOpenStatus } from '../../utils/businessHours'

// Thin strip above the navbar: location, live open/closed status, Google rating, phone.
function TopBar() {
  const [status] = useState(() => getOpenStatus())
  const mainPhone = SITE_INFO.phones[0]

  return (
    <div className="hidden border-b border-noir-800 bg-noir-950 text-xs text-noir-300 md:block">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-6 lg:px-10">
        <div className="flex items-center gap-5">
          <a
            href={SITE_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-gold-300"
          >
            <FaLocationDot className="text-gold-500" />
            {SITE_INFO.address.short}
          </a>
          <span className="h-3 w-px bg-noir-700" aria-hidden="true" />
          <span className="inline-flex items-center gap-2">
            <span className="relative flex size-2">
              {status.isOpen && (
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              )}
              <span
                className={`relative inline-flex size-2 rounded-full ${status.isOpen ? 'bg-emerald-400' : 'bg-noir-500'}`}
              />
            </span>
            {status.text}
          </span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={SITE_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 transition hover:text-gold-300"
          >
            <span className="flex text-gold-500" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <FaStar key={i} className="size-3" />
              ))}
            </span>
            <span>
              <strong className="font-semibold text-ivory-50">{SITE_INFO.google.rating}</strong> on Google ·{' '}
              {SITE_INFO.google.reviews} reviews
            </span>
          </a>
          <span className="h-3 w-px bg-noir-700" aria-hidden="true" />
          <a href={mainPhone.href} className="inline-flex items-center gap-2 transition hover:text-gold-300">
            <FaPhone className="text-gold-500" />
            {mainPhone.display}
          </a>
        </div>
      </div>
    </div>
  )
}

export default TopBar
