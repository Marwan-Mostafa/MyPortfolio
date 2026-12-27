// Temporary targets for the header links. Stage 5 replaces each one with the real section.
export default function Upcoming({ id, title, children }) {
  return (
    <section id={id} className="border-t border-mist">
      <div className="mx-auto max-w-290 px-5 py-14 lg:px-10">
        <h2 className="font-heading text-[34px] font-extrabold tracking-tight">{title}</h2>
        <p className="mt-2 text-slate">{children}</p>
      </div>
    </section>
  )
}
