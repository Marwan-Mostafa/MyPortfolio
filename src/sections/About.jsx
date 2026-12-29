import { BracesIcon, BranchIcon, CheckIcon, LayoutIcon, ReactIcon, ServerIcon } from '../components/ui/icons.jsx'
import { profile } from '../data/profile.js'
import { skillGroups } from '../data/skills.js'
import { useLanguage } from '../i18n/language.js'

const icons = {
  layout: LayoutIcon,
  braces: BracesIcon,
  react: ReactIcon,
  server: ServerIcon,
  check: CheckIcon,
  branch: BranchIcon,
}

export default function About() {
  const { t, pick } = useLanguage()

  return (
    <section id="about" aria-labelledby="about-title" className="bg-surface">
      <div className="container-page flex flex-col gap-10 py-16 lg:gap-18 lg:py-30">
        <div className="flex flex-col gap-6">
          <h2 id="about-title" className="text-xl font-semibold text-accent">
            {t.about.title}
          </h2>
          <p className="display max-w-[17em] font-heading text-[clamp(2.125rem,4.2vw,3.75rem)] leading-[1.15] font-bold tracking-[-0.03em] text-balance rtl:leading-[1.35]">
            {pick(profile.aboutLead)}
          </p>
        </div>

        <div className="flex flex-col gap-9 lg:flex-row lg:gap-18">
          <p className="text-lg leading-relaxed text-pretty lg:flex-1 lg:text-xl rtl:leading-[1.8]">{pick(profile.about)}</p>

          <dl className="min-w-0 lg:flex-[1.6]">
            {skillGroups.map((group) => {
              const SkillIcon = icons[group.icon]
              return (
                <div key={group.icon} className="flex flex-wrap gap-x-6 gap-y-1 border-t-2 border-ink py-4.5">
                  <dt className="flex flex-[1_1_12.5rem] items-center gap-3 font-heading text-lg font-bold">
                    <span className="text-accent">
                      <SkillIcon />
                    </span>
                    {pick(group.title)}
                  </dt>
                  <dd className="flex-[1.4_1_15rem] text-lg text-slate">{group.items.map(pick).join(pick({ en: ', ', ar: '، ' }))}</dd>
                </div>
              )
            })}
          </dl>
        </div>
      </div>
    </section>
  )
}
