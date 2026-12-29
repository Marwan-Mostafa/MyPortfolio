// A link in running content: its underline is drawn on hover. A site's mark goes before the
// text (`before`), an action icon after it (`after`).
export default function TextLink({ href, external = false, before, after, className = '', children, ...props }) {
  const newTab = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <a
      href={href}
      className={`engage inline-flex min-h-11 items-center gap-2 font-semibold transition-colors duration-250 ${className || 'text-[17px] text-accent engaged:text-ink'}`}
      {...newTab}
      {...props}
    >
      {before}
      <span className="draw">{children}</span>
      {after}
    </a>
  )
}
