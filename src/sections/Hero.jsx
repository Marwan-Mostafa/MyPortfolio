import Button from '../components/ui/Button.jsx'
import { DownloadIcon } from '../components/ui/icons.jsx'
import { profile } from '../data/profile.js'
import { useLanguage } from '../i18n/language.js'

export default function Hero() {
  const { t, pick } = useLanguage()
  const [firstName, lastName] = profile.name.split(' ')

  return (
    <section aria-labelledby="hero-title" className="mx-auto flex max-w-290 flex-col gap-10 px-5 pt-14 pb-18 md:flex-row md:items-center md:justify-between md:gap-8 lg:gap-14 lg:px-10">
      <div className="flex min-w-0 flex-1 flex-col gap-5">
        <h1 id="hero-title" className="font-name text-[clamp(58px,9vw,116px)] leading-[0.95] font-bold tracking-[-0.025em]">
          <span lang="en">
            {firstName} <br />
            {lastName}
          </span>
        </h1>
        <p className="flex items-center gap-3.5 font-heading text-[clamp(21px,2.2vw,28px)] font-bold text-accent">
          <span aria-hidden="true" className="h-0.75 w-10 bg-accent" />
          {pick(profile.role)}
        </p>
        <p className="max-w-[60ch] text-[clamp(17px,1.5vw,19px)] leading-relaxed text-pretty text-slate">{pick(profile.intro)}</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button href="#work" className="min-h-12! px-6!">
            {t.hero.work}
          </Button>
          <Button variant="secondary" href="#contact" className="min-h-12! px-6!">
            {t.hero.contact}
          </Button>
          {profile.cvUrl && (
            <Button variant="text" href={profile.cvUrl} download="Marwan-Mostafa-CV.pdf" className="px-3!">
              <DownloadIcon /> {t.hero.cv}
            </Button>
          )}
        </div>
      </div>

      <img
        src={profile.portrait}
        alt={t.hero.portrait}
        width="600"
        height="750"
        fetchPriority="high"
        className="aspect-[4/5] h-auto w-full max-w-100 rounded-card object-cover md:w-70 md:shrink-0 lg:w-95"
      />
    </section>
  )
}
