// `as` picks the HTML element, for example "article" for a project.
export default function Card({ as: Element = 'div', className = '', children, ...props }) {
  return (
    <Element
      className={`overflow-hidden rounded-card border border-mist bg-surface ${className}`}
      {...props}
    >
      {children}
    </Element>
  )
}
