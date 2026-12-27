import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'
import { ExternalIcon } from '../ui/icons.jsx'

export default function FeaturedCertificate({ certificate }) {
  const { title, description, provider, date, image, url, linkLabel } = certificate

  return (
    <Card as="article" className="flex flex-col md:flex-row">
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${linkLabel}: ${title}`} className="flex min-w-0 items-center justify-center bg-tint p-4 md:flex-1 md:p-6">
        <img src={image} alt={`${title} certificate`} className="h-auto w-full max-w-110" />
      </a>

      <div className="flex flex-col items-start justify-center gap-3 p-[clamp(20px,3vw,40px)] md:flex-1">
        <h3 className="font-heading text-[26px] leading-tight font-extrabold">{title}</h3>
        <p className="leading-relaxed text-slate">
          {description} {provider}, {date}.
        </p>
        <Button href={url} external aria-label={`${linkLabel}: ${title}`}>
          {linkLabel} <ExternalIcon />
        </Button>
      </div>
    </Card>
  )
}
