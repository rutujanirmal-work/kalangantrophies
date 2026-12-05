import { Fragment } from 'react'
import { motion } from 'motion/react'
import { EASE_LUXE, stagger } from '../../common/animations/variants'
import { V2_WHY } from '../constants/whyContent'

const word = {
  hidden: { opacity: 0, y: '0.5em' },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_LUXE } },
}
// Photo pills open sideways inside the sentence, pushing the words apart
const pill = {
  hidden: { width: 0, opacity: 0 },
  show: { width: '1.6em', opacity: 1, transition: { duration: 1.1, ease: EASE_LUXE, delay: 0.2 } },
}

function WhyHeading() {
  return (
    <div>
      <div>
        <p className="flex items-center gap-3 text-sm font-semibold tracking-wider text-v2-gold uppercase">
          <span className="h-px w-8 bg-v2-gold" />
          {V2_WHY.eyebrow}
        </p>
        <motion.h2
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className="mt-3 text-3xl leading-[1.1] font-bold sm:text-4xl xl:text-[2.6rem]"
        >
          {V2_WHY.title.map((part, i) =>
            part.image ? (
              <Fragment key={i}>
                <motion.span
                  variants={pill}
                  className="relative mx-[0.1em] inline-block h-[0.9em] overflow-hidden rounded-[0.3em] bg-[#eee2d4] align-[-0.1em]"
                >
                  {/* Whole award visible: the square photo is shown at full height in the middle of the pill */}
                  <img
                    src={part.image}
                    alt=""
                    loading="lazy"
                    className="absolute top-1/2 left-1/2 size-[1.05em] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover mask-x-from-70% mask-x-to-100%"
                  />
                </motion.span>{' '}
              </Fragment>
            ) : (
              part.text.split(' ').map((w, j) => (
                <Fragment key={`${i}-${j}`}>
                  <motion.span variants={word} className="inline-block">
                    {w}
                  </motion.span>{' '}
                </Fragment>
              ))
            ),
          )}
        </motion.h2>
        <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-pretty text-v2-muted">{V2_WHY.text}</p>
      </div>
    </div>
  )
}

export default WhyHeading
