import { motion } from 'motion/react'
import { fadeUp, stagger } from '../../common/animations/variants'
import { STORY_STEPS } from '../constants/storyContent'

// Phone & tablet: the 4 steps one below the other, each rising in with its photo.
function StoryList() {
  return (
    <ol className="relative mx-auto max-w-2xl space-y-10 px-6 lg:hidden">
      {STORY_STEPS.map((step, i) => {
        const Icon = step.icon
        return (
          <motion.li
            key={step.key}
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div variants={fadeUp} className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-noir-950 shadow-card">
              <img src={step.image} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
              <span className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-noir-950/80 to-transparent" />
              <span className="absolute bottom-4 left-5 font-display text-5xl leading-none text-ivory-50/25">
                {String(i + 1).padStart(2, '0')}
              </span>
            </motion.div>
            <motion.h3 variants={fadeUp} className="mt-5 flex items-center gap-3 text-3xl text-ink-900">
              <span className="grid size-9 place-items-center rounded-full border border-gold-500/40 text-gold-700">
                <Icon className="size-3.5" />
              </span>
              {step.title}
            </motion.h3>
            <motion.p variants={fadeUp} className="mt-2 leading-relaxed text-ink-600">
              {step.text}
            </motion.p>
          </motion.li>
        )
      })}
    </ol>
  )
}

export default StoryList
