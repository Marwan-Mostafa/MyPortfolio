export default function SectionHeading({ title, description, id }) {
  return (
    <div className="flex flex-col gap-2">
      <h2 id={id} className="font-heading text-[34px] leading-tight font-extrabold tracking-tight">
        {title}
      </h2>
      {description && <p className="leading-relaxed text-slate">{description}</p>}
    </div>
  )
}
