import { ChevronLeftIcon, ChevronRightIcon } from './icons.jsx'

const base =
  'inline-flex size-11 cursor-pointer items-center justify-center rounded-full border text-[15px] font-semibold transition'
const idle = 'border-control bg-white text-ink hover:bg-tint'
const current = 'border-cobalt bg-cobalt text-white'

// `page` starts at 0. Previous and next wrap around at both ends.
export default function Pagination({ page, pageCount, onChange, label }) {
  if (pageCount < 2) return null

  const go = (next) => onChange((next + pageCount) % pageCount)

  return (
    <nav aria-label={`${label} pages`} className="flex flex-wrap items-center justify-center gap-2">
      <button type="button" className={`${base} ${idle}`} onClick={() => go(page - 1)} aria-label={`Previous ${label} page`}>
        <ChevronLeftIcon />
      </button>

      {Array.from({ length: pageCount }, (_, index) => (
        <button
          key={index}
          type="button"
          className={`${base} ${index === page ? current : idle}`}
          onClick={() => go(index)}
          aria-label={`Show ${label} page ${index + 1}`}
          aria-current={index === page ? 'page' : undefined}
        >
          {index + 1}
        </button>
      ))}

      <button type="button" className={`${base} ${idle}`} onClick={() => go(page + 1)} aria-label={`Next ${label} page`}>
        <ChevronRightIcon />
      </button>

      <p className="sr-only" aria-live="polite">
        {`Page ${page + 1} of ${pageCount}`}
      </p>
    </nav>
  )
}
