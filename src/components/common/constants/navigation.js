// Home of the site. While we show the client several landing-page versions, "/" redirects
// here (see routes/AppRoutes.jsx). Change it to '/' once the client picks a version.
export const HOME_PATH = '/v1'

// Main menu. `menu` marks items that open a dropdown instead of a plain link.
export const NAV_ITEMS = [
  { label: 'Home', to: HOME_PATH },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products', menu: 'products' },
  { label: 'Occasions', to: '/occasions', menu: 'occasions' },
  { label: 'Our Work', to: '/our-work' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
]

export const QUOTE_PATH = '/get-a-quote'
