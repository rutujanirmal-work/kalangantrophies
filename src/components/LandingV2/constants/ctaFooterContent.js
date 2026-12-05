// Final call to action + footer (Version 2).
// In the CTA the visitor types a name and title and sees it etched on a crystal award,
// then sends it to the shop on WhatsApp (with their shortlist, if they made one).

export const V2_CTA = {
  eyebrow: 'Your turn',
  title: 'Whose name goes',
  highlight: 'on it?',
  text: 'Type it in and see it on the award. Send it to us and we’ll suggest the right piece, size and lettering.',
  nameLabel: 'Name',
  namePlaceholder: 'Priya Kulkarni',
  titleLabel: 'Award for',
  titlePlaceholder: 'Best Player',
  suggestions: ['Best Player', 'Employee of the Year', 'Best Student', 'With Gratitude', 'Winner'],
  send: 'Send this on WhatsApp',
  call: 'or call',
  shortlistNote: (n) => `Your shortlist (${n} ${n === 1 ? 'piece' : 'pieces'}) will be added to the message.`,
}

// Shown on the award when the fields are empty
export const AWARD_DEFAULT = { name: 'Your Name', title: 'Best Player', year: new Date().getFullYear() }

export const ctaMessage = (name, title, shortlistLines) =>
  [
    'Hi Kalangan Trophies, I would like an award engraved:',
    `• Name: ${name || '(to share)'}`,
    `• Award for: ${title || '(to share)'}`,
    ...(shortlistLines.length ? ['', 'Also from my shortlist:', ...shortlistLines] : []),
  ].join('\n')

export const V2_FOOTER = {
  about: 'Custom trophies, medals, mementos and manpatra, engraved in English or Marathi at our shop in Nigdi, Pune.',
  explore: 'Explore',
  visit: 'Visit',
  contact: 'Contact',
  backToTop: 'Back to top',
  rights: 'New Kalangan Trophies. All rights reserved.',
}

export const FOOTER_LINKS = [
  { label: 'Products', href: '#products' },
  { label: 'Occasions', href: '#occasions' },
  { label: 'How it’s made', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
]
