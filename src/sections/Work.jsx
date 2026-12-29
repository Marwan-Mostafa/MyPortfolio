import { useState } from 'react'
import ProjectCard from '../components/cards/ProjectCard.jsx'
import ProjectTile from '../components/cards/ProjectTile.jsx'
import Button from '../components/ui/Button.jsx'
import { GitHubIcon } from '../components/ui/brandIcons.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { githubUrl } from '../data/profile.js'
import { FEATURED_COUNT, projects } from '../data/projects.js'
import { useLanguage } from '../i18n/language.js'

const [first, ...others] = projects.slice(0, FEATURED_COUNT)
const rest = projects.slice(FEATURED_COUNT)

export default function Work() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)

  return (
    <section id="work" aria-labelledby="work-title">
      <div className="container-page flex flex-col gap-10 py-16 lg:gap-16 lg:pt-28 lg:pb-30">
        <SectionHeading id="work-title" title={t.work.title} description={t.work.description} />

        <div className="flex flex-col gap-11 lg:gap-18">
          <ProjectCard project={first} wide />
          <div className="grid gap-11 md:grid-cols-2 md:gap-x-8 lg:gap-14">
            {others.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-8 lg:gap-12">
          <Button variant="secondary" aria-expanded={open} aria-controls="more-projects" onClick={() => setOpen(!open)}>
            {open ? t.work.showLess : t.work.showMore(rest.length)}
          </Button>

          {/* Pictures inside a hidden list are not downloaded until it opens. */}
          <ul id="more-projects" hidden={!open} className="w-full grid-cols-2 gap-x-3.5 gap-y-6 not-[[hidden]]:grid lg:grid-cols-3 lg:gap-x-7 lg:gap-y-9">
            {rest.map((project) => (
              <ProjectTile key={project.id} project={project} />
            ))}
            <li>
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="engage flex flex-col gap-3 font-semibold lg:text-lg">
                <span className="select">
                  <span className="flex aspect-[16/10] items-center justify-center rounded-card border border-mist bg-surface">
                    <GitHubIcon />
                  </span>
                </span>
                <span>
                  <span className="draw [--rest:0%]">{t.work.onGitHub}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
