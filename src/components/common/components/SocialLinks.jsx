import { SOCIAL_LINKS } from '../constants/socialLinks'

function SocialLinks({ className = '', size = 'md' }) {
  const box = size === 'sm' ? 'size-9' : 'size-11'
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            title={name}
            className={`border-hairline grid ${box} place-items-center rounded-full text-gold-300 transition duration-500 ease-luxe hover:-translate-y-1 hover:border-gold-500 hover:bg-gold-500 hover:text-noir-950 hover:shadow-glow`}
          >
            <Icon className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  )
}

export default SocialLinks
