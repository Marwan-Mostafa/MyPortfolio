import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'
import { ExternalIcon } from '../ui/icons.jsx'
import { useLanguage } from '../../i18n/language.js'

export default function FeaturedCertificate({ certificate }) {
  const { t, pick } = useLanguage()
  const { title, description, provider, date, image, url, kind } = certificate
  const name = pick(title)
  const linkLabel = t.certificates[kind]

  return (
    <Card as="article" className="flex flex-col md:flex-row">
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${linkLabel}: ${name}`} className="flex min-w-0 items-center justify-center bg-tint p-4 md:w-80 md:shrink-0">
        <img src={image} alt={t.certificates.alt(name)} width="800" height="450" loading="lazy" className="h-auto w-full max-w-80" />
      </a>

      <div className="flex flex-col items-start justify-center gap-2 p-5 md:flex-1 md:px-8">
        <h3 className="font-heading text-[22px] leading-tight font-extrabold">{name}</h3>
        <p className="leading-relaxed text-slate">
          {pick(description)} <bdi>{provider}</bdi>{pick({ en: ', ', ar: '، ' })}{pick(date)}.
        </p>
        <Button href={url} external aria-label={`${linkLabel}: ${name}`}>
          {linkLabel} <ExternalIcon />
        </Button>
      </div>
    </Card>
  )
}
