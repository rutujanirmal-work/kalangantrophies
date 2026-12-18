import { Fragment } from 'react'
import { motion } from 'motion/react'
import { EASE_LUXE, stagger } from '../../common/animations/variants'
import { V2_WHY } from '../constants/whyContent'

const word = {
  hidden: { opacity: 0, y: '0.5em' },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_LUXE } },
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
          {V2_WHY.title.split(' ').map((w, i) => (
            <Fragment key={i}>
              <motion.span variants={word} className="inline-block">
                {w}
              </motion.span>{' '}
            </Fragment>
          ))}
        </motion.h2>
        <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-pretty text-v2-muted">{V2_WHY.text}</p>
      </div>
    </div>
  )
}

export default WhyHeading
