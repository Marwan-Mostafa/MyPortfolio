import { useLanguage } from '../../i18n/language.js'
import { ChevronLeftIcon, ChevronRightIcon } from './icons.jsx'

const base =
  'inline-flex size-11 cursor-pointer items-center justify-center rounded-full border text-[15px] font-semibold transition'
const idle = 'border-control bg-surface text-ink hover:bg-tint'
const current = 'border-cobalt bg-cobalt text-white'

// `page` starts at 0. Previous and next wrap around at both ends.
// Pass `names` to show a name on each page button instead of a number.
export default function Pagination({ page, pageCount, onChange, kind, names }) {
  const { t } = useLanguage()
  const labels = t.pagination[kind]
  if (pageCount < 2) return null

  const go = (next) => onChange((next + pageCount) % pageCount)

  return (
    <nav aria-label={labels.nav} className="flex flex-wrap items-center justify-center gap-2">
      <button type="button" className={`${base} ${idle}`} onClick={() => go(page - 1)} aria-label={labels.previous}>
        <span className="rtl:-scale-x-100">
          <ChevronLeftIcon />
        </span>
      </button>

      {/* With names, phones show them on their own row above the arrows. */}
      <div className={`flex flex-wrap justify-center gap-2 ${names ? 'max-sm:order-first max-sm:w-full' : ''}`}>
        {Array.from({ length: pageCount }, (_, index) => (
          <button
            key={index}
            type="button"
            className={`${base} ${index === page ? current : idle} ${names ? 'w-auto! px-3 sm:px-4' : ''}`}
            onClick={() => go(index)}
            aria-label={names ? undefined : labels.page(index + 1)}
            aria-current={index === page ? 'page' : undefined}
          >
            {names ? names[index] : index + 1}
          </button>
        ))}
      </div>

      <button type="button" className={`${base} ${idle}`} onClick={() => go(page + 1)} aria-label={labels.next}>
        <span className="rtl:-scale-x-100">
          <ChevronRightIcon />
        </span>
      </button>

      <p className="sr-only" aria-live="polite">
        {names ? t.pagination.showing(names[page]) : t.pagination.status(page + 1, pageCount)}
      </p>
    </nav>
  )
}
