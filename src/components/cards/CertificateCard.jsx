import Card from '../ui/Card.jsx'
import { ExternalIcon } from '../ui/icons.jsx'

// A thumbnail beside the text on phones, and above it on wider screens.
export default function CertificateCard({ certificate }) {
  const { title, provider, date, image, url, linkLabel } = certificate
  const frame = 'mt-4 ml-4 block aspect-[4/3] w-24 shrink-0 self-start overflow-hidden rounded-md bg-tint p-1 md:m-0 md:w-full md:self-auto md:rounded-none md:p-3.5'
  const picture = <img src={image} alt={`${title} certificate`} className="size-full object-contain" />
  const newTab = { target: '_blank', rel: 'noopener noreferrer', 'aria-label': `${linkLabel}: ${title}` }

  return (
    <Card as="article" className="flex rounded-xl! md:flex-col">
      {url ? (
        <a href={url} {...newTab} className={frame}>
          {picture}
        </a>
      ) : (
        <div className={frame}>{picture}</div>
      )}

      <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5 p-3.5 md:px-5 md:pt-4.5 md:pb-3">
        <h4 className="font-heading text-base leading-snug font-bold md:text-[17px]">{title}</h4>
        <p className="text-sm text-slate">
          {provider}, {date}
        </p>
        {url && (
          <a href={url} {...newTab} className="mt-auto inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-cobalt hover:text-ink">
            {linkLabel} <ExternalIcon />
          </a>
        )}
      </div>
    </Card>
  )
}
