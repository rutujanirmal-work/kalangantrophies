import { motion } from 'motion/react'
import GoldDust from '../../common/animations/GoldDust'
import { EASE_LUXE } from '../../common/animations/variants'

// The award, drawn in code: a gold star on a walnut base with a metal plate.
// The plate is a size container, so the text scales with it (cqw units) and long
// text shrinks to fit. Every change re-runs a light sweep and a short "laser" glow.

// Font size in cqw: big for short text, smaller for long text
const fit = (text, max, factor) => `${Math.min(max, factor / Math.max(text.length, 1))}cqw`

const WOOD =
  'repeating-linear-gradient(92deg, rgb(255 255 255 / 0.035) 0 2px, transparent 2px 9px), repeating-linear-gradient(88deg, rgb(0 0 0 / 0.18) 0 1px, transparent 1px 13px), linear-gradient(180deg, #6b3b1c 0%, #4a2812 55%, #2e180a 100%)'
const BRUSHED = 'repeating-linear-gradient(90deg, rgb(255 255 255 / 0.07) 0 1px, transparent 1px 3px)'

function Screw({ className }) {
  return (
    <span
      className={`absolute size-[2.2cqw] rounded-full ${className}`}
      style={{ background: 'radial-gradient(circle at 35% 35%, #fff7d6, #b08a3a 55%, #5e4a1a)' }}
    />
  )
}

function EngravedLine({ text, size, plate, className = '', lang, uppercase }) {
  return (
    <motion.p
      key={text}
      lang={lang}
      initial={{ opacity: 0.55, filter: 'blur(1.5px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.5, ease: EASE_LUXE }}
      className={`leading-tight break-words ${uppercase ? 'uppercase' : ''} ${className}`}
      style={{ fontSize: size, color: plate.ink, textShadow: `0 0.12cqw 0 ${plate.highlight}` }}
    >
      {text || ' '}
    </motion.p>
  )
}

function EngravingPlaque({ values, style, plate }) {
  const marathi = style.key === 'marathi'
  const sweepKey = `${values.title}|${values.name}|${values.line}|${style.key}|${plate.key}`

  return (
    <div className="relative mx-auto aspect-square w-full max-w-lg">
      <div className="bg-spotlight absolute inset-0" />
      <GoldDust originX={0.5} spread={0.25} count={30} className="absolute inset-0 size-full" />

      <div className="@container absolute inset-x-[8%] top-[6%] bottom-[8%] flex flex-col items-center">
        {/* Gold star on a stem */}
        <svg viewBox="0 0 100 120" className="w-[34%] drop-shadow-[0_10px_25px_rgb(201_164_76/0.45)]" aria-hidden="true">
          <defs>
            <linearGradient id="star-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff1c1" />
              <stop offset="40%" stopColor="#e6c77a" />
              <stop offset="70%" stopColor="#c9a44c" />
              <stop offset="100%" stopColor="#8a6a22" />
            </linearGradient>
          </defs>
          <polygon
            points="50,4 61,36 95,37 68,57 78,90 50,71 22,90 32,57 5,37 39,36"
            fill="url(#star-gold)"
            stroke="#9a7a2e"
            strokeWidth="1.2"
          />
          <polygon points="50,4 50,71 22,90 32,57 5,37 39,36" fill="#fff" opacity="0.12" />
          <path d="M44 86 L56 86 L60 112 L40 112 Z" fill="url(#star-gold)" />
          <rect x="30" y="110" width="40" height="8" rx="2" fill="url(#star-gold)" />
        </svg>

        {/* Walnut base */}
        <div
          className="relative -mt-[0.5cqw] flex w-full flex-1 items-center justify-center rounded-[2.5cqw] p-[5cqw] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]"
          style={{ background: WOOD }}
        >
          <span className="pointer-events-none absolute inset-0 rounded-[2.5cqw] ring-1 ring-black/40 ring-inset" />
          <span className="pointer-events-none absolute inset-x-0 top-0 h-[1.2cqw] rounded-t-[2.5cqw] bg-white/10" />

          {/* Metal plate */}
          <div
            className="relative flex size-full flex-col items-center justify-center gap-[1.6cqw] overflow-hidden rounded-[1cqw] px-[6cqw] text-center shadow-[inset_0_0_0_0.4cqw_rgb(0_0_0/0.25),0_0.6cqw_1.4cqw_rgb(0_0_0/0.5)] transition-[background] duration-700"
            style={{ background: `${BRUSHED}, ${plate.plate}` }}
          >
            <Screw className="top-[3cqw] left-[3cqw]" />
            <Screw className="top-[3cqw] right-[3cqw]" />
            <Screw className="bottom-[3cqw] left-[3cqw]" />
            <Screw className="right-[3cqw] bottom-[3cqw]" />

            <EngravedLine
              text={values.title}
              size={fit(values.title, marathi ? 6.5 : 6, marathi ? 80 : 70)}
              plate={plate}
              lang={style.lang}
              uppercase={!marathi}
              className={`${style.className} font-semibold`}
            />
            <span className="h-[0.3cqw] w-1/3 opacity-60" style={{ background: plate.ink }} />
            <EngravedLine
              text={values.name}
              size={fit(values.name, marathi ? 8 : 8.5, marathi ? 105 : 115)}
              plate={plate}
              lang={style.lang}
              className={`${style.className} ${style.key === 'classic' ? 'italic' : ''} font-semibold`}
            />
            <EngravedLine
              text={values.line}
              size={fit(values.line, 4.2, 95)}
              plate={plate}
              lang={style.lang}
              className={style.className}
            />

            {/* Light sweep, replayed on every change */}
            <motion.span
              key={sweepKey}
              aria-hidden="true"
              initial={{ x: '-130%' }}
              animate={{ x: '130%' }}
              transition={{ duration: 1.1, ease: EASE_LUXE }}
              className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/35 to-transparent"
            />
          </div>
        </div>
      </div>

      {/* Reflection on the glossy floor */}
      <div className="absolute inset-x-[12%] bottom-[3%] h-[4%] rounded-[50%] bg-black/60 blur-xl" />
    </div>
  )
}

export default EngravingPlaque
