import { useLanguage } from '../../i18n/language.js'
import { ExternalIcon } from '../ui/icons.jsx'
import TextLink from '../ui/TextLink.jsx'

// One line in the list of courses. A course without a `url` has no link.
export default function CourseItem({ course }) {
  const { t, pick } = useLanguage()
  const { title, provider, date, image, url, kind } = course

  return (
    <li className="flex items-center gap-4 border-t border-mist py-4.5 lg:gap-5">
      <img src={image} alt={t.certificates.alt(title)} width="112" height="84" loading="lazy" className="aspect-[4/3] w-21 shrink-0 bg-surface object-contain lg:w-28" />
      <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-6 gap-y-0.5">
        <div className="min-w-0 flex-[1_1_12.5rem]">
          <h4 className="text-lg leading-snug font-semibold">
            <bdi lang="en">{title}</bdi>
          </h4>
          <p className="mt-1 text-slate">
            <bdi>{provider}</bdi>
            {pick({ en: ', ', ar: '، ' })}
            {pick(date)}
          </p>
        </div>
        {url && (
          <TextLink href={url} external after={<ExternalIcon />} aria-label={`${t.certificates[kind]}: ${title}`}>
            {t.certificates[kind]}
          </TextLink>
        )}
      </div>
    </li>
  )
}
