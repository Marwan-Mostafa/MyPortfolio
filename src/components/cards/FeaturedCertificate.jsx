import { useLanguage } from '../../i18n/language.js'
import Button from '../ui/Button.jsx'
import { ExternalIcon } from '../ui/icons.jsx'

export default function FeaturedCertificate({ certificate }) {
  const { t, pick } = useLanguage()
  const { title, description, provider, date, image, url, kind } = certificate
  const name = pick(title)
  const linkLabel = t.certificates[kind]

  return (
    <article className="flex min-w-0 flex-col items-start gap-4">
      <div className="w-full bg-tint p-5.5 lg:p-10">
        <img src={image} alt={t.certificates.alt(name)} width="800" height="450" loading="lazy" className="block h-auto w-full" />
      </div>
      <h3 className="mt-2 font-heading text-[26px] leading-tight font-bold tracking-[-0.02em] lg:text-[32px]">{name}</h3>
      <p className="text-lg leading-relaxed text-pretty text-slate">
        {pick(description)} <bdi>{provider}</bdi>
        {pick({ en: ', ', ar: '، ' })}
        {pick(date)}.
      </p>
      <Button href={url} external aria-label={`${linkLabel}: ${name}`}>
        {linkLabel} <ExternalIcon />
      </Button>
    </article>
  )
}
