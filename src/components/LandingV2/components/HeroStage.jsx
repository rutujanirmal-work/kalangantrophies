import { AnimatePresence, motion } from 'motion/react'
import { EASE_LUXE } from '../../common/animations/variants'

// Warm "stage" card on the white page. The award floats gently up and down; slides
// crossfade with a small lift. Thumbnails below show progress and let you pick one.
function HeroStage({ slides, index, goTo, running, interval, onHoverChange }) {
  const slide = slides[index]

  return (
    <div onMouseEnter={() => onHoverChange(true)} onMouseLeave={() => onHoverChange(false)}>
      <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-v2-stage">
        <AnimatePresence mode="sync">
          <motion.div
            key={slide.word}
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 1.02 }}
            transition={{ duration: 0.9, ease: EASE_LUXE }}
            className="absolute inset-0"
          >
            {/* Gentle float, like the award is hovering */}
            <motion.img
              src={slide.image}
              alt={`${slide.label}: ${slide.detail}`}
              width="1000"
              height="1000"
              fetchPriority={index === 0 ? 'high' : 'auto'}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="size-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Counter + caption */}
        <span className="absolute top-5 right-5 rounded-full bg-v2-white/80 px-3 py-1 text-xs font-semibold tabular-nums backdrop-blur-md">
          {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </span>
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.word}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4, ease: EASE_LUXE }}
            className="absolute bottom-5 left-5 rounded-2xl bg-v2-white/85 px-4 py-2.5 backdrop-blur-md"
          >
            <p className="text-[0.7rem] font-semibold tracking-wider text-v2-gold uppercase">{slide.label}</p>
            <p className="text-sm font-medium">{slide.detail}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Thumbnails with a progress line under the active one */}
      <div className="mt-4 grid grid-cols-4 gap-3">
        {slides.map((s, i) => {
          const active = i === index
          return (
            <button
              key={s.word}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${s.label}`}
              aria-pressed={active}
              className={`group relative overflow-hidden rounded-2xl bg-v2-stage transition duration-500 ${
                active ? 'ring-2 ring-v2-gold' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <img src={s.image} alt="" loading="lazy" className="aspect-square w-full object-cover" />
              <span className="absolute inset-x-2 bottom-2 h-1 overflow-hidden rounded-full bg-v2-white/60">
                {active && (
                  <motion.span
                    key={`${index}-${running}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: running ? 1 : 0.0001 }}
                    transition={{ duration: running ? interval / 1000 : 0, ease: 'linear' }}
                    className="block h-full origin-left bg-v2-gold"
                  />
                )}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default HeroStage
