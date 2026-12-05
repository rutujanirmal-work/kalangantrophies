import { Link } from 'react-router'
import { FaTrophy } from 'react-icons/fa6'
import { HOME_PATH } from '../constants/navigation'

// Temporary wordmark. Swap the inner markup for the client's real logo file later.
function Logo({ className = '', onClick }) {
  return (
    <Link
      to={HOME_PATH}
      onClick={onClick}
      aria-label="New Kalangan Trophies, home"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span className="border-hairline grid size-10 place-items-center rounded-full bg-noir-900 text-gold-500 transition duration-500 ease-luxe group-hover:rotate-[-8deg] group-hover:shadow-glow">
        <FaTrophy className="size-4" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-semibold tracking-tight text-ivory-50">Kalangan</span>
        <span className="label mt-1 text-[0.6rem] whitespace-nowrap text-gold-500">Trophies · Nigdi, Pune</span>
      </span>
    </Link>
  )
}

export default Logo
