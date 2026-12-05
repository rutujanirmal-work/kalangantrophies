import { V3_PROCESS_STEPS } from './processContent'

// Scroll timeline for the plate: one stretch of scroll per step. Each step plays in the first
// 75% of its stretch and then holds, so it can be read.
export const STEPS = V3_PROCESS_STEPS.length

export const clamp01 = (v) => Math.min(1, Math.max(0, v))

// How far step `i` has played (0..1) at scroll progress p
export const stepPhase = (p, i) => clamp01((clamp01(p) * STEPS - i) / 0.75)

// The step being shown
export const stepAt = (p) => Math.min(STEPS - 1, Math.floor(clamp01(p) * STEPS))

// Scroll progress where step `i` has finished playing
export const progressFor = (i) => Math.min(1, (i + 0.8) / STEPS)
