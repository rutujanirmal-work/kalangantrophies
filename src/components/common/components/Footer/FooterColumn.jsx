import { Link } from 'react-router'

// A titled list of footer links.
function FooterColumn({ title, links }) {
  return (
    <div>
      <p className="label text-gold-500">{title}</p>
      <ul className="mt-6 space-y-3">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="group inline-flex items-center gap-2 text-sm text-noir-300 transition duration-300 hover:text-ivory-50"
            >
              <span className="h-px w-0 bg-gold-500 transition-all duration-500 ease-luxe group-hover:w-4" />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FooterColumn
