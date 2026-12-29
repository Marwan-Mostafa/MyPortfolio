const base =
  'engage sweep inline-flex min-h-13 cursor-pointer items-center justify-center gap-2.5 rounded-control border-2 px-6 text-[17px] font-semibold whitespace-nowrap active:scale-97 disabled:pointer-events-none disabled:opacity-60'

const variants = {
  primary: 'border-brand bg-brand text-white [--sweep:var(--color-brand-strong)] engaged:border-brand-strong',
  secondary: 'border-ink text-ink [--sweep:var(--color-ink)] engaged:text-paper',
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
