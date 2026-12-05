import { FaArrowRight, FaPenRuler } from 'react-icons/fa6'
import { whatsappLink } from '../../common/constants/siteInfo'
import { CUSTOM_CARD } from '../constants/productsContent'

// Last tile of the grid: for people who already know what they want.
function CustomDesignCard() {
  return (
    <a
      href={whatsappLink(CUSTOM_CARD.message)}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex h-full min-h-56 flex-col justify-between gap-6 overflow-hidden rounded-[1.4rem] bg-v2-gold p-6 text-v2-white sm:p-8 lg:min-h-0 lg:flex-row lg:items-center lg:justify-start lg:gap-8 lg:px-10 lg:py-7"
    >
      {/* Big faint rings that grow on hover */}
      <span aria-hidden="true" className="absolute -right-16 -bottom-16 size-64 rounded-full border border-v2-white/20 transition duration-700 ease-luxe group-hover:scale-125" />
      <span aria-hidden="true" className="absolute -right-6 -bottom-6 size-40 rounded-full border border-v2-white/25 transition duration-700 ease-luxe group-hover:scale-125" />

      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-v2-white/15 lg:size-14">
        <FaPenRuler className="size-5" />
      </span>
      <div className="relative lg:flex lg:flex-1 lg:items-center lg:justify-between lg:gap-8">
        <div>
          <h3 className="text-2xl font-bold sm:text-3xl">{CUSTOM_CARD.title}</h3>
          <p className="mt-2 max-w-xs text-v2-white/85 lg:max-w-md">{CUSTOM_CARD.text}</p>
        </div>
        <span className="mt-6 inline-flex shrink-0 lg:mt-0 items-center gap-3 rounded-full bg-v2-white py-2 pr-2 pl-5 font-semibold text-v2-ink">
          {CUSTOM_CARD.cta}
          <span className="grid size-8 place-items-center rounded-full bg-v2-ink text-v2-white transition duration-300 group-hover:translate-x-1">
            <FaArrowRight className="size-3" />
          </span>
        </span>
      </div>
    </a>
  )
}

export default CustomDesignCard
