import { usePointerTilt } from '../../hooks/usePointerTilt.js'
import { useSeen } from '../../hooks/useSeen.js'
import { useLanguage } from '../../i18n/language.js'
import Button from '../ui/Button.jsx'
import { ExternalIcon } from '../ui/icons.jsx'

// The certificate stands up from the desk, then a seal is stamped on it. It leans with the pointer.
// See styles/certificates.css.
export default function FeaturedCertificate({ certificate }) {
  const { t, pick } = useLanguage()
  const { ref, handlers } = usePointerTilt()
  useSeen(ref)
  const { title, description, provider, date, image, url, kind } = certificate
  const name = pick(title)
  const linkLabel = t.certificates[kind]

  return (
    <article className="flex min-w-0 flex-col items-start gap-4">
      <div ref={ref} {...handlers} className="certificate engage relative w-full bg-tint p-5.5 lg:p-10">
        <div className="certificate-sheet relative">
          <img src={image} alt={t.certificates.alt(name)} width="800" height="450" loading="lazy" className="block h-auto w-full" />
        </div>
        <svg viewBox="0 0 80 80" aria-hidden="true" className="certificate-seal absolute end-4 -bottom-6 size-16 lg:end-6 lg:-bottom-8 lg:size-21">
          <circle cx="40" cy="40" r="38" className="fill-brand stroke-white" strokeWidth="3" />
          <circle cx="40" cy="40" r="29" fill="none" stroke="white" strokeWidth="2" strokeDasharray="4 5.110" className="certificate-ring" />
          <path d="m28 41 8.500 8.500L53 32" pathLength="1" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="certificate-check" />
        </svg>
      </div>
      <h3 className="mt-6 font-heading text-[26px] leading-tight font-bold tracking-[-0.02em] lg:text-[32px]">{name}</h3>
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
