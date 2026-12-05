import { FaFacebookF, FaInstagram, FaWhatsapp, FaXTwitter } from 'react-icons/fa6'
import { whatsappLink } from './siteInfo'

// TODO: client to confirm final social links.
export const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://www.instagram.com/kalangan_trophies/', icon: FaInstagram },
  { name: 'Facebook', href: 'https://www.facebook.com/386044581268257/', icon: FaFacebookF },
  { name: 'X (Twitter)', href: 'https://x.com/Kalangantrophy', icon: FaXTwitter },
  { name: 'WhatsApp', href: whatsappLink(), icon: FaWhatsapp },
]
