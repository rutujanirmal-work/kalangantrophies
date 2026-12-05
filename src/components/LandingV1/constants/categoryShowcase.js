import { ALL_CATEGORIES } from '../../common/constants/productCategories'
import acrylic from '../../../assets/products/category-acrylic.webp'
import metalCups from '../../../assets/products/category-metal-cups.webp'
import medals from '../../../assets/products/category-medals.webp'
import led from '../../../assets/products/category-led.webp'
import wooden from '../../../assets/products/category-wooden.webp'
import manpatra from '../../../assets/products/category-manpatra.webp'
import mementos from '../../../assets/products/category-mementos.webp'
import sashes from '../../../assets/products/category-sashes.webp'

// "Shop by category" section on the homepage.
// Demo photos: replace the files in src/assets/products/ with real photos (same names).

export const SHOWCASE_HEADING = {
  label: 'Our collections',
  title: 'Crafted for every kind of',
  highlight: 'win.',
  intro:
    'From a crystal award for your best employee to a framed manpatra for a lifetime of service: choose a collection and we make it yours with your name, logo and message.',
  viewAll: 'View all products',
}

const bySlug = Object.fromEntries(ALL_CATEGORIES.map((c) => [c.slug, c]))

// span: grid size of the tile (phone = 2 columns, desktop = 4 columns).
// position: which part of the photo stays visible when the tile crops it.
const TILES = [
  { slug: 'acrylic-trophies', image: acrylic, width: 1200, height: 1200, span: 'col-span-2 row-span-2' },
  { slug: 'metal-trophies', image: metalCups, width: 1024, height: 1536, span: 'row-span-2' },
  { slug: 'medals', image: medals, width: 900, height: 900 },
  { slug: 'led-trophies', image: led, width: 900, height: 900 },
  { slug: 'wooden-trophies', image: wooden, width: 900, height: 900 },
  {
    slug: 'frame-manpatra',
    name: 'Manpatra',
    nameMarathi: 'मानपत्र',
    image: manpatra,
    width: 1200,
    height: 800,
    span: 'col-span-2',
    position: '50% 30%',
  },
  { slug: 'glass-mementos', image: mementos, width: 900, height: 900 },
  { slug: 'winner-sashes', image: sashes, width: 900, height: 900 },
]

export const SHOWCASE_TILES = TILES.map((tile) => ({ ...bySlug[tile.slug], ...tile }))

// Categories without a photo tile, listed in the last "more" tile
const shown = new Set(TILES.map((t) => t.slug))
export const MORE_CATEGORIES = ALL_CATEGORIES.filter((c) => !shown.has(c.slug))
