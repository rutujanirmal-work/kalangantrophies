// Real business details, taken from the current website and the Google Business profile.
// Social links are the ones on their current site; the client will confirm the final ones.

export const SITE_INFO = {
  name: 'New Kalangan Trophies',
  shortName: 'Kalangan Trophies',
  marathiName: 'कलंगन ट्रॉफीज',
  tagline: 'Custom trophies, medals & mementos, crafted in Nigdi, Pune.',

  phones: [
    { label: 'Call / WhatsApp', display: '+91 84840 36991', href: 'tel:+918484036991' },
    { label: 'Call', display: '+91 97301 86199', href: 'tel:+919730186199' },
    { label: 'Office', display: '080 4803 4159', href: 'tel:08048034159' },
  ],
  email: 'kalangantrophies@gmail.com',

  whatsapp: {
    number: '918484036991',
    defaultMessage: 'Hi Kalangan Trophies, I would like a quote for trophies.',
  },

  address: {
    line1: 'Office No. 4, 1st Floor, Vakratund Commercial Complex',
    line2: 'Tilak Chowk, Old Mumbai–Pune Hwy, Nigdi Gaothan',
    city: 'PCMC, Pune, Maharashtra 411044',
    short: 'Nigdi, PCMC, Pune',
  },
  mapUrl: 'https://maps.google.com/?cid=9565585982263251130',
  geo: { lat: 18.6597899, lng: 73.7765281 }, // shop pin on Google Maps

  // 0 = Sunday … 6 = Saturday, 24h times (IST)
  hours: [
    { days: 'Mon – Sat', time: '9:30 AM – 8:00 PM' },
    { days: 'Sunday', time: '10:00 AM – 6:00 PM' },
  ],
  hoursByDay: {
    0: { open: '10:00', close: '18:00' },
    1: { open: '09:30', close: '20:00' },
    2: { open: '09:30', close: '20:00' },
    3: { open: '09:30', close: '20:00' },
    4: { open: '09:30', close: '20:00' },
    5: { open: '09:30', close: '20:00' },
    6: { open: '09:30', close: '20:00' },
  },

  google: { rating: 4.9, reviews: 413 },
}

export const whatsappLink = (message = SITE_INFO.whatsapp.defaultMessage) =>
  `https://wa.me/${SITE_INFO.whatsapp.number}?text=${encodeURIComponent(message)}`
