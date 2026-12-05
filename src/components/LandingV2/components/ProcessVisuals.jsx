import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { FaCheck } from 'react-icons/fa6'

// Step 2: the layout photo with little notes that pop up on it
export function DesignNotes({ step }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })

  return (
    <div ref={ref} className="relative size-full overflow-hidden rounded-[1.5rem]">
      <img src={step.image} alt={step.alt} loading="lazy" className="size-full object-cover" />
      {step.notes.map((note, i) => (
        <motion.span
          key={note.text}
          initial={{ opacity: 0, scale: 0.6, y: 10 }}
          animate={inView ? { opacity: 1, scale: 1, y: 0 } : undefined}
          transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.4 + i * 0.35 }}
          style={{ left: note.left, top: note.top }}
          className="absolute inline-flex items-center gap-2 rounded-full bg-v2-ink/85 px-3 py-1.5 text-[0.7rem] font-semibold whitespace-nowrap text-v2-white shadow-lg backdrop-blur-md sm:text-xs"
        >
          <span className="size-1.5 rounded-full bg-v2-gold" />
          {note.text}
        </motion.span>
      ))}
    </div>
  )
}

// Step 4: the finishing photo with a checklist that ticks itself
export function FinishChecklist({ step }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })

  return (
    <div ref={ref} className="relative size-full overflow-hidden rounded-[1.5rem]">
      <img src={step.image} alt={step.alt} loading="lazy" className="size-full object-cover" />
      <ul className="absolute bottom-4 left-4 space-y-1.5 rounded-2xl bg-v2-white/90 p-3 pr-5 text-sm font-semibold text-v2-ink shadow-lg backdrop-blur-md">
        {step.checklist.map((item, i) => (
          <li key={item} className="flex items-center gap-2.5">
            <motion.span
              initial={{ scale: 0, backgroundColor: '#e7e3da' }}
              animate={inView ? { scale: 1, backgroundColor: '#b8862b' } : undefined}
              transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.5 + i * 0.45 }}
              className="grid size-5 place-items-center rounded-full text-v2-white"
            >
              <FaCheck className="size-2.5" />
            </motion.span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
