import { FaArrowRight, FaEnvelope, FaLocationDot, FaPhone, FaRegClock } from 'react-icons/fa6'
import { SITE_INFO } from '../../constants/siteInfo'

function FooterContact() {
  const { address } = SITE_INFO
  return (
    <div>
      <p className="label text-gold-500">Visit the studio</p>
      <ul className="mt-6 space-y-5 text-sm text-noir-300">
        <li className="flex gap-3">
          <FaLocationDot className="mt-1 size-3.5 shrink-0 text-gold-500" />
          <div>
            <address className="not-italic leading-relaxed">
              {address.line1}
              <br />
              {address.line2}
              <br />
              {address.city}
            </address>
            <a
              href={SITE_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-2 inline-flex items-center gap-2 font-semibold text-gold-300"
            >
              Get directions <FaArrowRight className="size-3 transition group-hover:translate-x-1" />
            </a>
          </div>
        </li>
        <li className="flex gap-3">
          <FaRegClock className="mt-1 size-3.5 shrink-0 text-gold-500" />
          <div>
            {SITE_INFO.hours.map((h) => (
              <p key={h.days}>
                <span className="text-ivory-50">{h.days}</span> · {h.time}
              </p>
            ))}
          </div>
        </li>
        <li className="flex gap-3">
          <FaPhone className="mt-1 size-3.5 shrink-0 text-gold-500" />
          <div className="space-y-1">
            {SITE_INFO.phones.map((p) => (
              <a key={p.href} href={p.href} className="block transition hover:text-gold-300">
                {p.display} <span className="text-xs text-noir-500">· {p.label}</span>
              </a>
            ))}
          </div>
        </li>
        <li className="flex gap-3">
          <FaEnvelope className="mt-1 size-3.5 shrink-0 text-gold-500" />
          <a href={`mailto:${SITE_INFO.email}`} className="break-all transition hover:text-gold-300">
            {SITE_INFO.email}
          </a>
        </li>
      </ul>
    </div>
  )
}

export default FooterContact
