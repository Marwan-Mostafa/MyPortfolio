import Button from '../components/ui/Button.jsx'
import { DownloadIcon } from '../components/ui/icons.jsx'
import { profile } from '../data/profile.js'
import { useLanguage } from '../i18n/language.js'

const handle = 'absolute -top-1.5 size-3.5 border-2 border-brand bg-white'

export default function Hero() {
  const { t, pick } = useLanguage()
  const [firstName, lastName] = profile.name.split(' ')

  return (
    <section aria-labelledby="hero-title" className="overflow-x-clip bg-surface">
      <div className="container-page flex flex-col gap-11 pt-9 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:pt-16">
        <div className="flex min-w-0 flex-1 flex-col gap-5.5 lg:gap-7 lg:pb-22">
          <h1 id="hero-title" className="font-heading text-[clamp(3.875rem,10vw,9rem)] leading-[0.98] font-extrabold tracking-[-0.055em]">
            <span lang="en">
              {firstName} <br />
              {lastName}
            </span>
          </h1>
          <p className="display font-heading text-[clamp(1.5rem,2.4vw,2.125rem)] leading-tight font-bold tracking-[-0.02em]">{pick(profile.role)}</p>
          <p className="max-w-[34em] text-lg leading-[1.55] text-pretty lg:text-[21px] rtl:leading-[1.8]">{pick(profile.intro)}</p>
          <div className="mt-1 flex flex-wrap gap-3">
            <Button href="#work">{t.hero.work}</Button>
            {profile.cvUrl && (
              <Button variant="secondary" href={profile.cvUrl} download="Marwan-Mostafa-CV.pdf">
                <DownloadIcon /> {t.hero.cv}
              </Button>
            )}
          </div>
        </div>

        {/* The portrait has no background: it stands on the section's bottom edge, in front of a selected layer. */}
        <div className="relative mx-auto flex w-full max-w-120 items-end justify-center lg:mx-0 lg:max-w-140 lg:flex-[0_1_35rem]">
          <div aria-hidden="true" className="absolute inset-x-3.5 bottom-0 h-[66%] bg-backdrop outline-2 -outline-offset-2 outline-frame lg:inset-x-6 lg:h-[72%]">
            <span className={`${handle} -left-1.5`} />
            <span className={`${handle} -right-1.5`} />
          </div>
          <img src={profile.portrait} alt={t.hero.portrait} width="833" height="968" fetchPriority="high" className="relative h-auto w-[92%] lg:w-[94%]" />
        </div>
      </div>
    </section>
  )
}
