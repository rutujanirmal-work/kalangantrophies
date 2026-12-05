import { V3_OCCASIONS } from './occasionsContent'

// Scroll timeline for the ticket stack: each ticket holds for a while, then tears off.
// The last ticket never tears. UNITS = tears + a final hold.
export const COUNT = V3_OCCASIONS.length
export const UNITS = COUNT - 1 + 0.6

const smooth = (t) => t * t * (3 - 2 * t)
const clamp01 = (v) => Math.min(1, Math.max(0, v))

// How far ticket `i` has torn away (0 = in place, 1 = gone) at scroll progress p
export const tearOf = (p, i) => (i >= COUNT - 1 ? 0 : smooth(clamp01((clamp01(p) * UNITS - i - 0.5) / 0.5)))

// The ticket on top of the stack
export const frontOf = (p) => {
  let n = 0
  for (let i = 0; i < COUNT; i++) if (tearOf(p, i) > 0.5) n++
  return Math.min(n, COUNT - 1)
}

// Scroll progress where ticket `i` is on top and still
export const progressFor = (i) => Math.min(1, (i + 0.2) / UNITS)
