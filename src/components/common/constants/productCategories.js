// Product categories, cleaned up from the current website's category list.
// Shared by the Navbar mega menu, the Footer and the Products pages.

export const PRODUCT_GROUPS = [
  {
    title: 'Trophies',
    categories: [
      { slug: 'acrylic-trophies', name: 'Acrylic Trophies', blurb: 'Crystal-clear, laser-engraved, made to your logo' },
      { slug: 'metal-trophies', name: 'Metal Trophies & Cups', blurb: 'High-shine cups for champions and tournaments' },
      { slug: 'wooden-trophies', name: 'Wooden Trophies', blurb: 'Warm, classic awards for corporate milestones' },
      { slug: 'fibre-trophies', name: 'Fibre Trophies', blurb: 'Detailed sculpted figures, great value in bulk' },
      { slug: 'led-trophies', name: 'LED & Laser-Cut Trophies', blurb: 'Illuminated awards that light up the stage' },
      { slug: 'special-trophies', name: 'Special Trophies', blurb: 'One-of-a-kind pieces for signature awards' },
    ],
  },
  {
    title: 'Medals & Mementos',
    categories: [
      { slug: 'medals', name: 'Medals', blurb: 'Gold, silver and bronze, with custom ribbons' },
      { slug: 'glass-mementos', name: 'Glass Box Mementos', blurb: 'Elegant keepsakes for guests and speakers' },
      { slug: 'table-top-mementos', name: 'Table-top Mementos', blurb: 'Desk pieces people keep for years' },
      { slug: 'badges', name: 'Metal Badges', blurb: 'Crisp metal badges for teams and events' },
      { slug: 'winner-sashes', name: 'Winner Sashes', blurb: 'Pageant and event sashes, custom printed' },
    ],
  },
  {
    title: 'Manpatra',
    titleMarathi: 'मानपत्र',
    categories: [
      { slug: 'frame-manpatra', name: 'Frame Manpatra', blurb: 'Framed felicitation for Satkar ceremonies' },
      { slug: 'wooden-manpatra', name: 'Wooden Manpatra', blurb: 'Engraved wood for a lasting tribute' },
      { slug: 'pustak-manpatra', name: 'Pustak Manpatra', blurb: 'Book-style manpatra, presented with grace' },
      { slug: 'wall-piece-manpatra', name: 'Wall-piece Manpatra', blurb: 'Made to be displayed with pride' },
    ],
  },
]

export const ALL_CATEGORIES = PRODUCT_GROUPS.flatMap((group) => group.categories)
