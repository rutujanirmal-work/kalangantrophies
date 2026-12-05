import { motion, useTransform } from 'motion/react'
import { V3_PLATE, V3_PROCESS_CHAT, V3_PROCESS_HEAD } from '../constants/processContent'
import { clamp01, stepPhase } from '../constants/processTimeline'
import { useSharedName } from '../hooks/useSharedName'

const ease = (t) => t * t * (3 - 2 * t)
const ramp = (v, a, b) => ease(clamp01((v - a) / (b - a)))
const bell = (v) => Math.sin(Math.PI * clamp01(v))

// Materials
const BRASS = 'linear-gradient(135deg, #b4852f 0%, #ecd290 32%, #c79a45 52%, #f3dfa2 72%, #a87a2c 100%)'
const STEEL = 'linear-gradient(180deg, #fbfbfa 0%, #d3d5d6 40%, #a2a6a9 58%, #e9eaeb 100%)'
const KRAFT = 'linear-gradient(180deg, #d7b98a 0%, #c9a56f 100%)'
const KRAFT_INSIDE = 'linear-gradient(180deg, #a98656 0%, #b8945f 100%)'
const CUT = 'text-[#3a2810] [text-shadow:0_1px_0_rgb(255_242_205/0.8),0_-1px_0_rgb(60_40_10/0.45)]'
const OUTLINE = 'text-transparent [-webkit-text-stroke:1px_rgb(60_40_10/0.55)]'

const CLOTH = {
  aspectRatio: '1.3 / 1',
  borderRadius: '16% 22% 18% 24%',
  backgroundImage:
    'repeating-linear-gradient(45deg, rgb(255 255 255 / 0.22) 0 2px, transparent 2px 5px), linear-gradient(135deg, #dde7f1, #a9bccf)',
  clipPath: 'polygon(0 0, 72% 0, 100% 34%, 100% 100%, 0 100%)',
  filter: 'drop-shadow(0 10px 12px rgb(30 40 60 / 0.4))',
}

// Where things sit on the bench, in % of the bench (the plate is 84% wide and 42% tall)
const PLATE_LEFT = 8
const PLATE_W = 84
const PLATE_MID = 51 // vertical middle of the plate
const laserAt = (cut) => 0.1 + 0.8 * cut // laser position across the plate (0..1)

const SPARKS = [
  [-14, -18],
  [12, -22],
  [-20, -6],
  [18, -10],
  [-6, -26],
  [8, -14],
]

// The workbench: one brass plate goes through the whole process as `progress` (0..1) moves.
// 1 Tell: the order comes in as chat.  2 Design: a caliper measures the plate, guide lines and
// outline lettering are drawn.  3 Engrave: a laser runs along its rail and cuts the letters while
// the view zooms in.  4 Finish: a cloth polishes the plate, it goes into a gift box and is stamped.
// The name on the plate is the one typed in the engraving studio (section 2).
function PlateBench({ progress }) {
  const [typed] = useSharedName()
  const name = typed.trim() || V3_PLATE.name
  const s = (i) => stepPhase(progress.get(), i)

  // 1 Tell
  const chatOut = useTransform(() => 1 - ramp(s(1), 0, 0.3))
  const chat0 = useTransform(() => ramp(s(0), 0.05, 0.35) * chatOut.get())
  const chat1 = useTransform(() => ramp(s(0), 0.45, 0.8) * chatOut.get())
  const chatY0 = useTransform(() => (1 - ramp(s(0), 0.05, 0.35)) * 14)
  const chatY1 = useTransform(() => (1 - ramp(s(0), 0.45, 0.8)) * 14)
  // The plate waits low under the chat, then moves up to its place
  const benchY = useTransform(() => `${(1 - ramp(s(1), 0, 0.3)) * 20}%`)

  // 2 Design: caliper comes in, opens to the plate width, leaves
  const caliperIn = useTransform(() => ramp(s(1), 0.05, 0.25) * (1 - ramp(s(1), 0.85, 1)))
  const caliperY = useTransform(() => `${(1 - caliperIn.get()) * -120}%`)
  const open = () => 0.25 + 0.75 * ramp(s(1), 0.2, 0.65)
  const jawX = useTransform(() => `${PLATE_LEFT + PLATE_W * open()}%`)
  const reading = useTransform(() => (V3_PLATE.width * open()).toFixed(1))
  const guides = useTransform(() => ramp(s(1), 0.45, 0.8))
  const guidesOpacity = useTransform(() => ramp(s(1), 0.4, 0.55) * (1 - ramp(s(3), 0, 0.3)))
  const notes = useTransform(() => ramp(s(1), 0.55, 0.85) * (1 - ramp(s(2), 0, 0.2)))
  const outline = useTransform(() => ramp(s(1), 0.5, 0.95))

  // 3 Engrave: the laser runs across, everything left of it is cut; the view zooms in on it
  const gantryIn = useTransform(() => ramp(s(2), 0, 0.12) * (1 - ramp(s(2), 0.92, 1)))
  const gantryY = useTransform(() => `${(1 - gantryIn.get()) * -160}%`)
  const cut = () => clamp01((s(2) - 0.1) / 0.8)
  const cutEdge = () => (cut() <= 0 ? 0 : cut() >= 1 ? 1 : laserAt(cut()))
  const cutClip = useTransform(() => `inset(-10% ${(1 - cutEdge()) * 100}% -10% 0)`)
  const outlineClip = useTransform(() => `inset(-10% 0 -10% ${cutEdge() * 100}%)`)
  const laserX = useTransform(() => `${PLATE_LEFT + PLATE_W * laserAt(cut())}%`)
  const laserOn = useTransform(() => (cut() > 0 && cut() < 1 ? 1 : 0))
  const zoom = useTransform(() => 1 + 0.3 * bell((s(2) - 0.05) / 0.9))
  const zoomOrigin = useTransform(() => `${PLATE_LEFT + PLATE_W * laserAt(cut())}% 28%`)

  // 4 Finish: polish with a cloth, then into the box and stamped
  const rub = () => ramp(s(3), 0.02, 0.42)
  const clothOn = useTransform(() => ramp(s(3), 0, 0.06) * (1 - ramp(s(3), 0.38, 0.46)))
  const clothX = useTransform(() => `${8 + rub() * 60}%`)
  const clothY = useTransform(() => `${PLATE_MID - 12 + Math.sin(rub() * Math.PI * 5) * 9}%`)
  const clothR = useTransform(() => Math.sin(rub() * Math.PI * 5) * 14)
  const shineX = useTransform(() => `${-40 + rub() * 170}%`)
  const pack = () => ramp(s(3), 0.45, 0.72)
  const plateScale = useTransform(() => 1 - 0.26 * pack())
  const plateDrop = useTransform(() => `${pack() * 18}%`)
  const boxOn = useTransform(() => ramp(s(3), 0.38, 0.6))
  const boxY = useTransform(() => `${(1 - boxOn.get()) * 70}%`)
  const stamp = useTransform(() => ramp(s(3), 0.78, 0.95))
  const stampScale = useTransform(() => 1.6 - stamp.get() * 0.6)

  // The lettering, drawn twice: outline (design) and cut (engrave). Sizes follow the bench width.
  const nameSize = `min(7.4cqw, ${(160 / Math.max(name.length, 8)).toFixed(2)}cqw)`
  const lettering = (style) => (
    <div className={`absolute inset-0 grid place-items-center text-center ${style}`}>
      <div>
        <p className="text-[max(0.5rem,1.8cqw)] font-semibold tracking-[0.35em] uppercase">
          {V3_PLATE.top} ·{' '}
          <span lang="mr" className="tracking-normal">
            {V3_PLATE.topMr}
          </span>
        </p>
        <p style={{ fontSize: nameSize }} className="mt-[0.8cqw] font-v3-display leading-none whitespace-nowrap">
          {name}
        </p>
        <p className="mt-[1cqw] text-[max(0.48rem,1.6cqw)] font-semibold tracking-[0.28em] uppercase">{V3_PLATE.bottom}</p>
      </div>
    </div>
  )

  return (
    <div
      aria-hidden="true"
      className="@container relative mx-auto aspect-[5/4] w-full max-w-[42rem] overflow-hidden rounded-[1.75rem] border border-v3-stone bg-[#efe9dc] bg-[linear-gradient(rgb(27_26_23/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(27_26_23/0.06)_1px,transparent_1px)] bg-[size:28px_28px] shadow-v3-soft"
    >
      {/* 1 Tell: the order comes in */}
      <div className="absolute inset-x-3 top-3 z-20 flex flex-col gap-1.5 sm:inset-x-8 sm:top-7 sm:gap-2">
        {V3_PROCESS_CHAT.map((m, i) => (
          <motion.p
            key={m.text}
            style={{ opacity: i ? chat1 : chat0, y: i ? chatY1 : chatY0 }}
            className={`max-w-[90%] rounded-2xl px-3 py-1.5 text-[0.7rem] leading-snug shadow-sm sm:max-w-[80%] sm:px-3.5 sm:py-2 sm:text-sm ${
              m.from === 'you'
                ? 'self-end rounded-br-md bg-[#dff3d6] text-v3-ink'
                : 'self-start rounded-bl-md bg-v3-porcelain text-v3-ink'
            }`}
          >
            {m.text}
          </motion.p>
        ))}
      </div>

      {/* Everything on the bench moves together (and zooms while engraving) */}
      <motion.div style={{ y: benchY }} className="absolute inset-0">
        <motion.div style={{ scale: zoom, transformOrigin: zoomOrigin }} className="absolute inset-0">
          {/* 4 Finish: back of the gift box */}
          <motion.div
            style={{ y: boxY, opacity: boxOn, backgroundImage: KRAFT_INSIDE }}
            className="absolute inset-x-[13%] top-[38%] bottom-[9%] rounded-t-md"
          >
            <span className="absolute -top-[6%] left-[4%] h-[30%] w-[38%] -rotate-6 rounded-sm bg-[#fdfaf3] shadow-sm" />
            <span className="absolute -top-[8%] right-[4%] h-[30%] w-[40%] rotate-[7deg] rounded-sm bg-[#f7f1e4] shadow-sm" />
          </motion.div>

          {/* The plate */}
          <motion.div
            style={{ scale: plateScale, y: plateDrop, backgroundImage: BRASS }}
            className="absolute top-[30%] left-[8%] aspect-[3/1.2] w-[84%] overflow-hidden rounded-lg shadow-[0_18px_30px_-12px_rgb(60_40_10/0.55),inset_0_0_0_1px_rgb(255_240_200/0.5),inset_0_0_0_6px_rgb(120_85_25/0.18)]"
          >
            {['left-[2.5%] top-[6%]', 'right-[2.5%] top-[6%]', 'left-[2.5%] bottom-[6%]', 'right-[2.5%] bottom-[6%]'].map((at) => (
              <span
                key={at}
                className={`absolute ${at} aspect-square w-[2.2%] rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff3cf,#8a6420)] shadow-[0_1px_1px_rgb(0_0_0/0.3)]`}
              />
            ))}

            {/* 2 Design: guide lines */}
            <motion.div style={{ opacity: guidesOpacity }} className="absolute inset-0">
              {['31%', '67%', '79%'].map((top) => (
                <motion.span
                  key={top}
                  style={{ top, scaleX: guides }}
                  className="absolute inset-x-[7%] h-px border-t border-dashed border-[#3a2810]/45"
                />
              ))}
              <motion.span
                style={{ scaleY: guides }}
                className="absolute inset-y-[10%] left-1/2 w-px border-l border-dashed border-[#3a2810]/35"
              />
            </motion.div>

            {/* Lettering: outline, then cut */}
            <motion.div style={{ opacity: outline, clipPath: outlineClip }} className="absolute inset-0">
              {lettering(OUTLINE)}
            </motion.div>
            <motion.div style={{ clipPath: cutClip }} className="absolute inset-0">
              {lettering(CUT)}
            </motion.div>

            {/* 4 Finish: polish shine */}
            <motion.span
              style={{ left: shineX, opacity: clothOn }}
              className="absolute -inset-y-4 w-1/3 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.8),transparent)]"
            />
          </motion.div>

          {/* 2 Design: drawing notes */}
          <motion.ul
            style={{ opacity: notes }}
            className="absolute inset-x-[6%] top-[76%] flex flex-wrap justify-center gap-1.5 text-[max(0.6rem,1.7cqw)] font-semibold text-v3-ink"
          >
            {V3_PLATE.notes.map((n) => (
              <li key={n} className="rounded-full border border-dashed border-v3-ink/30 bg-v3-porcelain/85 px-2.5 py-1">
                {n}
              </li>
            ))}
          </motion.ul>

          {/* 2 Design: the caliper */}
          <motion.div style={{ y: caliperY, opacity: caliperIn }} className="absolute inset-x-0 top-[14%] h-[17%]">
            {/* beam with mm ticks */}
            <div
              style={{ backgroundImage: STEEL }}
              className="absolute inset-x-[4%] top-0 h-[26%] rounded-sm shadow-[0_4px_8px_-3px_rgb(0_0_0/0.35)]"
            >
              <span className="absolute inset-x-[2%] bottom-0 h-[40%] bg-[repeating-linear-gradient(90deg,rgb(30_30_30/0.55)_0_1px,transparent_1px_6px)]" />
            </div>
            {/* fixed jaw, at the plate's left edge */}
            <span
              style={{ backgroundImage: STEEL }}
              className="absolute top-[20%] bottom-0 left-[5.6%] w-[2.4%] [clip-path:polygon(0_0,100%_0,100%_100%,60%_100%,0_70%)]"
            />
            {/* sliding jaw + readout */}
            <motion.div style={{ left: jawX }} className="absolute top-[-14%] bottom-0">
              <span
                style={{ backgroundImage: STEEL }}
                className="absolute top-[30%] bottom-0 left-0 w-[1.3cqw] min-w-1.5 [clip-path:polygon(0_0,100%_0,100%_70%,40%_100%,0_100%)]"
              />
              <span className="absolute top-0 right-0 flex h-[52%] items-center gap-[0.6cqw] rounded-md bg-[#2b2a27] px-[1.2cqw] shadow-md">
                <motion.span className="rounded-sm bg-[#c9d6b8] px-[0.8cqw] font-mono text-[max(0.55rem,1.9cqw)] font-bold text-[#1d2615] tabular-nums">
                  {reading}
                </motion.span>
                <span className="text-[max(0.45rem,1.4cqw)] font-bold text-[#e9e4d8]">mm</span>
              </span>
            </motion.div>
          </motion.div>

          {/* 3 Engrave: rail, laser head, beam, sparks */}
          <motion.div style={{ y: gantryY, opacity: gantryIn }} className="absolute inset-0">
            <div className="absolute inset-x-[2%] top-[7%] h-[3%] rounded-full bg-[linear-gradient(180deg,#5a5853,#22211f)] shadow-[0_6px_10px_-4px_rgb(0_0_0/0.5)]" />
            <motion.div style={{ left: laserX }} className="absolute top-[4%] h-[11%] w-[9%] -translate-x-1/2">
              <div className="absolute inset-x-0 top-0 bottom-[22%] grid place-items-center rounded-md bg-[linear-gradient(180deg,#3a3935,#1b1a17)] shadow-lg">
                <span className="text-[max(0.4rem,1.2cqw)] font-bold tracking-[0.15em] text-v3-brass-light uppercase">
                  {V3_PLATE.laser}
                </span>
              </div>
              <div className="absolute bottom-0 left-1/2 h-[26%] w-[30%] -translate-x-1/2 rounded-b-md bg-[linear-gradient(180deg,#77736a,#3a3935)]" />
            </motion.div>
          </motion.div>
          <motion.div style={{ left: laserX, opacity: laserOn }} className="absolute top-[15%] h-[36%] w-0">
            <span className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-[linear-gradient(180deg,rgb(255_150_90/0.2),#ff7a3c_60%,#fff)] shadow-[0_0_8px_2px_rgb(255_120_60/0.7)]" />
            <span className="absolute bottom-0 left-1/2 size-3 -translate-x-1/2 translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_5px_rgb(255_140_60/0.95),0_0_30px_10px_rgb(255_200_100/0.6)]" />
            {SPARKS.map(([dx, dy], i) => (
              <motion.span
                key={i}
                animate={{ x: [0, dx], y: [0, dy, dy + 10], opacity: [1, 1, 0] }}
                transition={{ duration: 0.55, repeat: Infinity, delay: i * 0.09, ease: 'easeOut' }}
                className="absolute bottom-0 left-0 size-1 rounded-full bg-[#ffd27a] shadow-[0_0_4px_1px_rgb(255_170_60/0.9)]"
              />
            ))}
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -36], x: [0, i % 2 ? 8 : -8], opacity: [0.35, 0], scale: [0.6, 1.8] }}
                transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.45, ease: 'easeOut' }}
                className="absolute bottom-0 -left-3 size-6 rounded-full bg-[#8d877b]/60 blur-md"
              />
            ))}
          </motion.div>

          {/* 4 Finish: front of the gift box, with the stamp */}
          <motion.div
            style={{ y: boxY, opacity: boxOn, backgroundImage: KRAFT }}
            className="absolute inset-x-[9%] top-[72%] bottom-[3%] rounded-b-md shadow-[0_-2px_0_rgb(255_255_255/0.35)_inset,0_14px_24px_-12px_rgb(60_40_10/0.5)]"
          >
            <span className="absolute inset-y-0 left-[22%] w-[5%] bg-[#8c2f2a]/85" />
          </motion.div>
          <motion.div
            style={{ opacity: stamp, scale: stampScale, rotate: -12 }}
            className="absolute top-[66%] right-[11%] grid aspect-square w-[19%] place-items-center rounded-full border-[3px] border-[#2f6b3a] bg-v3-paper/80 text-center text-[#2f6b3a]"
          >
            <div className="grid size-[86%] place-items-center rounded-full border border-dashed border-[#2f6b3a]">
              <p className="leading-none">
                <span className="block font-v3-display text-[max(1rem,3.6cqw)]">{V3_PROCESS_HEAD.stamp}</span>
                <span className="mt-[0.6cqw] block text-[max(0.4rem,1.1cqw)] font-bold tracking-[0.16em] uppercase">
                  {V3_PROCESS_HEAD.stampSub}
                </span>
              </p>
            </div>
          </motion.div>

          {/* 4 Finish: the polishing cloth (microfibre, stitched edge, one corner folded) */}
          <motion.div
            style={{ left: clothX, top: clothY, rotate: clothR, opacity: clothOn, ...CLOTH }}
            className="absolute w-[24%]"
          >
            <span className="absolute inset-[9%] rounded-[12%] border border-dashed border-white/80" />
            <span className="absolute top-0 right-0 h-[34%] w-[28%] bg-[linear-gradient(225deg,transparent_50%,#8fa4ba_50%)]" />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default PlateBench
