// Version 3, section 8: the closing call to action ("award night") and the footer.
// CTA: a dark stage with a spotlight on a trophy. As it scrolls in, a card slides out of a brass
// envelope: "And the award goes to…" with the name typed in the engraving studio (editable here
// too). The WhatsApp button sends that name to the shop.
// Footer: links to the sections, the address, hours and phones, and a big brass wordmark.
// TODO (confirm with client): final social links.
import cup from '../../../assets/landing-v3/turntable/cup.webp'

export { castMessage as awardMessage } from './engraveContent'

export const V3_AWARD = {
  eyebrow: 'Award night',
  title: 'And the award',
  highlight: 'goes to…',
  envelope: 'The award goes to',
  label: 'Name on the award',
  placeholder: 'Type a name',
  sub: 'Engraved at our shop in Nigdi, Pune',
  text: 'Tell us the name and the occasion. We will suggest the right piece, size and lettering.',
  whatsapp: 'Order on WhatsApp',
  call: 'Call',
  trophy: cup,
  max: 16,
}

export const V3_FOOTER = {
  about: 'Custom trophies, medals, mementos and manpatra, engraved in English or Marathi at our shop in Nigdi, Pune.',
  explore: 'Explore',
  visit: 'Visit',
  contact: 'Contact',
  backToTop: 'Back to top',
  rights: 'New Kalangan Trophies. All rights reserved.',
}

// Section ids are set on the sections themselves
export const V3_FOOTER_LINKS = [
  { label: 'Catalogue', href: '#catalogue' },
  { label: 'Occasions', href: '#occasions' },
  { label: 'How it’s made', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit the shop', href: '#visit' },
  { label: 'Questions', href: '#faq' },
]
