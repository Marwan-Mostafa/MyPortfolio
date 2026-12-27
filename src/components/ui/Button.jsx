const base =
  'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-control px-5 text-[15px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-50'

const variants = {
  primary: 'border border-cobalt bg-cobalt text-white hover:brightness-90',
  secondary: 'border border-control bg-surface text-ink hover:bg-tint',
  text: 'text-accent hover:text-ink',
}

// Renders a link when it has an href (it goes somewhere), otherwise a button (it does something).
export default function Button({ variant = 'primary', href, external = false, className = '', children, ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    const newTab = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a href={href} className={classes} {...newTab} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
