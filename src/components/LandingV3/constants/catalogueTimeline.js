import { V3_PAGES } from './catalogueContent'

// The book has a cover plus one leaf per product. Turning the cover shows product 1; turning
// leaf k shows product k+1. TURNS = number of leaves that ever turn (the last leaf stays).
export const TURNS = V3_PAGES.length
// Scroll is split into TURNS + 0.5 units: each unit holds the open spread for its first half,
// then turns the next leaf in its second half. The extra half unit holds the last spread.
export const UNITS = TURNS + 0.5

const smooth = (t) => t * t * (3 - 2 * t)
const clamp01 = (v) => Math.min(1, Math.max(0, v))

// How far leaf `j` has turned (0 = flat on the right, 1 = flat on the left) at scroll progress p
export const leafTurn = (p, j) => smooth(clamp01((clamp01(p) * UNITS - j - 0.5) / 0.5))

// Which product is open (-1 = book still closed)
export const openPage = (p) => {
  let n = 0
  for (let j = 0; j < TURNS; j++) if (leafTurn(p, j) > 0.5) n++
  return n - 1
}

