import ProjectCard from '../components/cards/ProjectCard.jsx'
import Button from '../components/ui/Button.jsx'
import Pagination from '../components/ui/Pagination.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Slides from '../components/ui/Slides.jsx'
import { ExternalIcon } from '../components/ui/icons.jsx'
import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'
import usePagination from '../hooks/usePagination.js'
import { useLanguage } from '../i18n/language.js'

export default function Work() {
  const { t } = useLanguage()
  const { page, pageCount, setPage } = usePagination(projects, 1)

  return (
    <section id="work" aria-labelledby="work-title" className="bg-surface">
      <div className="mx-auto flex max-w-290 flex-col gap-8 px-5 py-18 lg:px-10">
        <SectionHeading id="work-title" title={t.work.title} description={t.work.description} />

        <Slides page={page} onChange={setPage} pages={projects.map((project) => <ProjectCard key={project.id} project={project} />)} />

        <Pagination page={page} pageCount={pageCount} onChange={setPage} kind="project" names={projects.map((project) => project.name)} />

        <Button variant="secondary" href={profile.github} external className="self-center">
          {t.work.all} <ExternalIcon />
        </Button>
      </div>
    </section>
  )
}
