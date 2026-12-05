import { Link } from 'react-router'
import { motion } from 'motion/react'
import { FaArrowRight } from 'react-icons/fa6'
import { followPointer, imageReveal, spotlightClass, tileReveal } from '../constants/tileEffects'

// On hover: the photo slowly zooms, a gold spotlight follows the pointer,
// the blurb slides up and a gold arrow appears.
function CategoryTile({ tile, index }) {
  return (
    <motion.li variants={tileReveal} className={`relative ${tile.span ?? ''}`}>
      <Link
        to={`/products/${tile.slug}`}
        onPointerMove={followPointer}
        className="group relative block size-full overflow-hidden rounded-3xl bg-noir-950 shadow-card"
      >
        {/* Outer layer = hover zoom, inner image = reveal zoom (kept apart so they don't fight) */}
        <span className="absolute inset-0 transition-transform duration-[1.4s] ease-luxe group-hover:scale-[1.06]">
          <motion.img
            variants={imageReveal}
            src={tile.image}
            alt=""
            width={tile.width}
            height={tile.height}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: tile.position ?? '50% 50%' }}
            className="size-full object-cover"
          />
        </span>

        <span className={spotlightClass} />
        <span className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-noir-950 via-noir-950/55 to-transparent transition duration-700 ease-luxe group-hover:h-4/5" />
        <span className="absolute inset-0 rounded-3xl ring-1 ring-gold-500/0 transition duration-700 ring-inset group-hover:ring-gold-500/50" />

        <span className="label absolute top-4 left-4 text-[0.6rem] text-gold-300/80 sm:top-5 sm:left-6">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="absolute top-3 right-3 grid size-9 -translate-x-2 translate-y-2 place-items-center rounded-full bg-gold-500 text-noir-950 opacity-0 transition duration-500 ease-luxe group-hover:translate-0 group-hover:opacity-100 sm:top-5 sm:right-5 sm:size-11">
          <FaArrowRight className="size-3.5 -rotate-45" />
        </span>

        <span className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
          <span className="flex flex-wrap items-baseline gap-x-3 font-display text-base leading-tight text-ivory-50 sm:text-xl lg:text-2xl">
            {tile.name}
            {tile.nameMarathi && (
              <span lang="mr" className="text-sm text-gold-300 sm:text-lg">
                {tile.nameMarathi}
              </span>
            )}
          </span>
          {/* Blurb: grid-rows trick animates height from 0 to auto */}
          <span className="hidden grid-rows-[0fr] transition-all duration-700 ease-luxe group-hover:grid-rows-[1fr] sm:grid">
            <span className="overflow-hidden">
              <span className="block pt-2 text-sm text-ivory-100/80">{tile.blurb}</span>
            </span>
          </span>
        </span>
      </Link>
    </motion.li>
  )
}

export default CategoryTile
