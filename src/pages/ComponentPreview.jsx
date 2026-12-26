import { useState } from 'react'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Chip from '../components/ui/Chip.jsx'
import Field from '../components/ui/Field.jsx'
import Pagination from '../components/ui/Pagination.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { CodeIcon, ExternalIcon } from '../components/ui/icons.jsx'
import usePagination from '../hooks/usePagination.js'

// Placeholder items, only to try the pagination. Real data arrives in stage 3.
const samples = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth']

export default function ComponentPreview() {
  const { page, pageCount, pageItems, setPage } = usePagination(samples, 2)
  const [clicks, setClicks] = useState(0)
  const [email, setEmail] = useState('')
  const emailError = email && !email.includes('@') ? 'Enter an email address with an @.' : ''

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-10 px-5 pb-16">
      <SectionHeading title="Components" description="Try each one with a mouse, touch and the keyboard." />

      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => setClicks(clicks + 1)}>Clicked {clicks} times</Button>
        <Button variant="secondary" href="https://github.com/Marwan-Mostafa/MyPortfolio" external>
          Source code <CodeIcon />
        </Button>
        <Button variant="text" href="#top">
          Text link <ExternalIcon />
        </Button>
        <Button disabled>Disabled</Button>
      </div>

      <ul className="flex flex-wrap gap-2">
        <Chip>HTML5</Chip>
        <Chip>Tailwind CSS</Chip>
        <Chip>JavaScript</Chip>
      </ul>

      <div className="grid gap-4 sm:grid-cols-2">
        {pageItems.map((item) => (
          <Card as="article" key={item} className="p-6">
            <h3 className="font-heading text-xl font-bold">{item} card</h3>
            <p className="mt-2 text-slate">Hover to see the border and shadow.</p>
          </Card>
        ))}
      </div>
      <Pagination page={page} pageCount={pageCount} onChange={setPage} label="sample" />

      <form className="flex max-w-md flex-col gap-4" onSubmit={(event) => event.preventDefault()} noValidate>
        <Field label="Email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} error={emailError} />
        <Field label="Message" multiline />
      </form>
    </div>
  )
}
