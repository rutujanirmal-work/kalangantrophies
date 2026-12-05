import { V3_TURNTABLE } from './heroContent'

// The hero's scroll timeline, shared by the orbit and the trophy name.
// Each trophy gets SPIN units (a full turn at the front), then MOVE units while the circle turns on.
export const N = V3_TURNTABLE.length
const SPIN = 1
const MOVE = 0.6
const TOTAL = N * SPIN + (N - 1) * MOVE
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const clamp01 = (v) => Math.min(1, Math.max(0, v))

// Scroll progress (0–1) → where the circle is (in trophies) and how far each trophy has spun (0–1)
export function timeline(p) {
  const x = clamp01(p) * TOTAL
  const k = Math.min(N - 1, Math.floor(x / (SPIN + MOVE)))
  const local = x - k * (SPIN + MOVE)
  const spinning = local <= SPIN
  const platter = spinning ? k : k + ease(Math.min(1, (local - SPIN) / MOVE))
  const spins = V3_TURNTABLE.map((_, j) => (j < k ? 1 : j > k ? 0 : spinning ? ease(local / SPIN) : 1))
  return { platter, spins, front: Math.round(platter) }
}
