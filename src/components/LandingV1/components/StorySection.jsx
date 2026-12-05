import { motion } from 'motion/react'
import { fadeUp, stagger } from '../../common/animations/variants'
import { STORY_HEADING } from '../constants/storyContent'
import StoryPinned from './StoryPinned'
import StoryList from './StoryList'

// "How it's made": Design → Engrave → Finish → Deliver, on a light ivory stage.
function StorySection() {
  return (
    <section aria-labelledby="story-title" className="bg-ivory-100 pt-20 pb-20 sm:pt-28 lg:pb-0">
      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        className="mx-auto mb-12 flex max-w-7xl flex-col gap-6 px-6 sm:mb-16 md:flex-row md:items-end md:justify-between lg:mb-0 lg:px-10"
      >
        <div>
          <motion.p variants={fadeUp} className="label flex items-center gap-3 text-gold-700">
            <span className="h-px w-8 bg-gold-500" />
            {STORY_HEADING.label}
          </motion.p>
          <motion.h2
            id="story-title"
            variants={fadeUp}
            className="mt-4 max-w-xl text-4xl leading-[1.05] font-medium text-ink-900 sm:text-5xl lg:text-6xl"
          >
            {STORY_HEADING.title} <em className="text-gold-700">{STORY_HEADING.highlight}</em>
          </motion.h2>
        </div>
        <motion.p variants={fadeUp} className="max-w-sm text-sm leading-relaxed text-ink-600 sm:text-base">
          {STORY_HEADING.intro}
        </motion.p>
      </motion.div>

      <StoryPinned />
      <StoryList />
    </section>
  )
}

export default StorySection
