export default function SectionHeading({ title, description, id }) {
  return (
    <div className="flex flex-col gap-3.5">
      <h2 id={id} className="font-heading text-[clamp(2.375rem,4.45vw,4rem)] leading-[1.15] font-bold tracking-[-0.03em] text-balance">
        {title}
      </h2>
      {description && <p className="text-lg leading-relaxed text-pretty text-slate">{description}</p>}
    </div>
  )
}
