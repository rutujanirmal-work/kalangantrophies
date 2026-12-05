import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { SAMPLE_CHAT } from '../constants/processContent'

// When it comes into view, the sample chat plays out: messages appear one by one,
// with "typing…" dots before each reply from the shop.
const TIMELINE = [400, 2000, 3000, 4600] // when each message appears (ms)
const TYPING_FOR = 1000 // how long the dots show before a shop message

function ChatPreview() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()
  const [shown, setShown] = useState(0)
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    if (!inView || reduceMotion) return
    const timers = SAMPLE_CHAT.flatMap((msg, i) => {
      const t = [
        setTimeout(() => {
          setShown(i + 1)
          setTyping(false)
        }, TIMELINE[i]),
      ]
      if (msg.from === 'shop') t.push(setTimeout(() => setTyping(true), TIMELINE[i] - TYPING_FOR))
      return t
    })
    return () => timers.forEach(clearTimeout)
  }, [inView, reduceMotion])

  const visible = reduceMotion ? SAMPLE_CHAT : SAMPLE_CHAT.slice(0, shown)

  return (
    <div ref={ref} className="flex size-full flex-col overflow-hidden rounded-[1.5rem] bg-v2-mist p-4 text-v2-ink sm:p-5">
      {/* Chat header */}
      <div className="flex items-center gap-3 border-b border-v2-line pb-3">
        <span className="grid size-9 place-items-center rounded-full bg-v2-ink font-v2-display text-sm font-bold text-v2-white">K</span>
        <div>
          <p className="text-sm font-semibold">Kalangan Trophies</p>
          <p className="text-xs text-emerald-600">{typing ? 'typing…' : 'online'}</p>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden pt-4">
        <AnimatePresence initial={false}>
          {visible.map((msg) => (
            <motion.p
              key={msg.text}
              layout
              initial={{ opacity: 0, y: 14, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 380, damping: 26 }}
              className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-snug ${
                msg.from === 'you'
                  ? 'origin-bottom-right self-end rounded-br-md bg-v2-ink text-v2-white'
                  : 'origin-bottom-left self-start rounded-bl-md bg-v2-white shadow-sm'
              }`}
            >
              {msg.text}
            </motion.p>
          ))}
          {typing && (
            <motion.span
              key="typing"
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex gap-1 self-start rounded-2xl rounded-bl-md bg-v2-white px-3.5 py-3 shadow-sm"
              aria-hidden="true"
            >
              {[0, 1, 2].map((d) => (
                <motion.span
                  key={d}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.15 }}
                  className="size-1.5 rounded-full bg-v2-muted"
                />
              ))}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <p className="mt-3 text-center text-[0.65rem] text-v2-muted">Sample conversation</p>
    </div>
  )
}

export default ChatPreview
