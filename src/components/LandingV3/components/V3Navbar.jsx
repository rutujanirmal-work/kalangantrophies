import { Link } from 'react-router'
import { FaArrowRight } from 'react-icons/fa6'
import { whatsappLink } from '../../common/constants/siteInfo'

// Version 3 navbar: a thin bar across the top, serif wordmark on the left,
// one quiet "Get a quote" link on the right. Sections get linked as they are built.
function V3Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-v3-stone/70 bg-v3-paper/75 backdrop-blur-xl">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link to="/v3" aria-label="Kalangan Trophies, home" className="font-v3-display text-2xl">
          Kalangan<em className="text-v3-brass">.</em>
        </Link>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-sm font-semibold"
        >
          Get a quote
          <span className="grid size-8 place-items-center rounded-full border border-v3-ink/20 transition duration-300 group-hover:border-v3-brass group-hover:bg-v3-brass group-hover:text-v3-porcelain">
            <FaArrowRight className="size-3" />
          </span>
        </a>
      </nav>
    </header>
  )
}

export default V3Navbar
