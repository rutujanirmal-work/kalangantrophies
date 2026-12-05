import { useState } from 'react'
import { motion, useTransform } from 'motion/react'
import OccasionKit from './OccasionKit'

const STEP = 16 // px each stacked card sits lower than the one before

// One occasion card. On desktop the cards pin one after another and stack like a deck:
// cards underneath shrink a little as later ones slide over them. The photo zooms in
// slightly as the "how many people" slider goes up.
function OccasionCard({ occasion, index, total, progress, stacked }) {
  const [count, setCount] = useState(occasion.slider.start)
  const { min, max } = occasion.slider
  const targetScale = 1 - (total - 1 - index) * 0.04
  const scale = useTransform(progress, [index / total, 1], [1, targetScale])
  const imageScale = 1 + ((count - min) / (max - min)) * 0.12

  return (
    <div
      data-occasion={occasion.id}
      className="scroll-mt-28 lg:sticky lg:top-0 lg:flex lg:h-svh lg:items-start lg:pt-[10.5rem]"
    >
      <motion.article
        aria-labelledby={`v2-occ-${occasion.id}`}
        style={stacked ? { scale, top: index * STEP } : undefined}
        className="relative grid w-full origin-top overflow-hidden rounded-[2rem] border border-v2-line bg-v2-white p-2.5 shadow-v2-card lg:h-[calc(100svh-13rem)] lg:max-h-[38rem] lg:grid-cols-[1fr_1.1fr]"
      >
        {/* Photo (top on phones, right on desktop) */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-v2-stage lg:order-2 lg:aspect-auto">
          <motion.img
            src={occasion.image}
            alt={occasion.alt}
            width="1200"
            height="900"
            loading="lazy"
            animate={{ scale: imageScale }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className="size-full object-cover"
          />
          <span className="absolute top-4 left-4 rounded-full bg-v2-white/85 px-3 py-1.5 text-xs font-semibold backdrop-blur-md">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        <div className="flex flex-col p-4 sm:p-6 lg:overflow-y-auto lg:p-8 xl:p-10 [scrollbar-width:thin]">
          <p className="text-xs font-semibold tracking-wider text-v2-gold uppercase">{occasion.label}</p>
          <h3 id={`v2-occ-${occasion.id}`} className="mt-2 text-3xl font-bold xl:text-4xl">
            {occasion.title}
          </h3>
          <p className="mt-2 max-w-md leading-relaxed text-v2-muted">{occasion.text}</p>
          <div className="mt-6 lg:mt-auto lg:pt-6">
            <OccasionKit occasion={occasion} count={count} onCount={setCount} />
          </div>
        </div>
      </motion.article>
    </div>
  )
}

export default OccasionCard
