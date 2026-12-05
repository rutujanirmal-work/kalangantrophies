import { Link } from 'react-router'

const VARIANTS = {
  // Metallic gold with a light sweep on hover
  gold:
    'bg-gold-metal text-noir-950 shadow-glow hover:-translate-y-0.5 before:absolute before:inset-y-0 before:-left-1/2 before:w-1/3 before:-skew-x-12 before:bg-white/40 before:blur-sm before:transition-all before:duration-700 before:ease-luxe hover:before:left-[130%]',
  outline: 'border-hairline text-gold-300 hover:border-gold-500 hover:bg-gold-500/10',
  dark: 'bg-noir-950 text-ivory-50 hover:bg-noir-800',
}

const SIZES = {
  sm: 'h-10 px-5 text-sm',
  md: 'h-12 px-7 text-sm',
  lg: 'h-14 px-8 text-base',
}

// Renders a router <Link> for internal paths, an <a> for external links, else a <button>.
function Button({ to, href, variant = 'gold', size = 'md', className = '', children, ...props }) {
  const classes = `relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold tracking-wide whitespace-nowrap transition duration-500 ease-luxe ${VARIANTS[variant]} ${SIZES[size]} ${className}`
  const content = <span className="relative z-10 inline-flex items-center gap-2">{children}</span>

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  )
}

export default Button
