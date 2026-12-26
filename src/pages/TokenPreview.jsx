// Class names are written in full so Tailwind can find them at build time.
const colors = [
  { name: 'ink', hex: '#101B3D', className: 'bg-ink', use: 'Text, contact section' },
  { name: 'cobalt', hex: '#2341D9', className: 'bg-cobalt', use: 'Buttons, links' },
  { name: 'paper', hex: '#F4F6FA', className: 'bg-paper', use: 'Page background' },
  { name: 'mist', hex: '#D5DCEC', className: 'bg-mist', use: 'Borders' },
  { name: 'slate', hex: '#48536E', className: 'bg-slate', use: 'Secondary text' },
  { name: 'tint', hex: '#E9EDF6', className: 'bg-tint', use: 'Chips, image frames' },
  { name: 'control', hex: '#6B7591', className: 'bg-control', use: 'Input and button borders' },
  { name: 'danger', hex: '#B42318', className: 'bg-danger', use: 'Form errors' },
]

const type = [
  { label: 'font-name, 700', className: 'font-name text-5xl font-bold sm:text-7xl', sample: 'Marwan Mostafa' },
  { label: 'font-heading, 800', className: 'font-heading text-3xl font-extrabold', sample: 'Selected work' },
  { label: 'font-heading, 700', className: 'font-heading text-xl font-bold', sample: 'Frontend developer' },
  { label: 'font-sans, 400', className: 'text-base text-slate', sample: 'Responsive interfaces built from Figma designs.' },
  { label: 'font-sans, 600', className: 'text-base font-semibold', sample: 'Verify certificate' },
]

const radii = [
  { label: 'rounded-control, 8px', className: 'rounded-control' },
  { label: 'rounded-card, 16px', className: 'rounded-card' },
]

function Section({ title, children }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-heading text-2xl font-extrabold">{title}</h2>
      {children}
    </section>
  )
}

export default function TokenPreview() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-12 px-5 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="font-heading text-4xl font-extrabold">Design tokens</h1>
        <p className="text-slate">Colours, fonts and corner radii.</p>
      </header>

      <Section title="Colours">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {colors.map((color) => (
            <li key={color.name} className="overflow-hidden rounded-card border border-mist bg-white">
              <div className={`h-24 border-b border-mist ${color.className}`} />
              <div className="p-4 text-sm">
                <p className="font-semibold">
                  {color.name} {color.hex}
                </p>
                <p className="text-slate">{color.use}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Type">
        <ul className="divide-y divide-mist rounded-card border border-mist bg-white px-5">
          {type.map((item) => (
            <li key={item.label} className="flex flex-col gap-1 py-4">
              <span className="text-sm text-slate">{item.label}</span>
              <span className={item.className}>{item.sample}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Corners">
        <ul className="flex flex-wrap gap-4">
          {radii.map((radius) => (
            <li
              key={radius.label}
              className={`flex h-24 w-48 items-center justify-center border border-control bg-white text-sm ${radius.className}`}
            >
              {radius.label}
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}
