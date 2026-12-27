import Card from '../ui/Card.jsx'
import { ExternalIcon } from '../ui/icons.jsx'

// A compact card, so the courses take less room than the projects.
export default function CertificateCard({ certificate }) {
  const { title, provider, date, image, url, linkLabel } = certificate
  const frame = 'ml-4 block aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-md bg-tint p-1'
  const picture = <img src={image} alt={`${title} certificate`} loading="lazy" className="size-full object-contain" />
  const newTab = { target: '_blank', rel: 'noopener noreferrer', 'aria-label': `${linkLabel}: ${title}` }

  return (
    <Card as="article" className="flex items-center rounded-xl!">
      {url ? (
        <a href={url} {...newTab} className={frame}>
          {picture}
        </a>
      ) : (
        <div className={frame}>{picture}</div>
      )}

      <div className="flex min-w-0 flex-1 flex-col items-start gap-1 p-3.5">
        <h4 className="font-heading text-base leading-snug font-bold">{title}</h4>
        <p className="text-sm text-slate">
          {provider}, {date}
        </p>
        {url && (
          <a href={url} {...newTab} className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-cobalt hover:text-ink">
            {linkLabel} <ExternalIcon />
          </a>
        )}
      </div>
    </Card>
  )
}
