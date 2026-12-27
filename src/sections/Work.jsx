import ProjectCard from '../components/cards/ProjectCard.jsx'
import Button from '../components/ui/Button.jsx'
import Pagination from '../components/ui/Pagination.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Slides from '../components/ui/Slides.jsx'
import { ExternalIcon } from '../components/ui/icons.jsx'
import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'
import usePagination from '../hooks/usePagination.js'

export default function Work() {
  const { page, pageCount, setPage } = usePagination(projects, 1)

  return (
    <section id="work" aria-labelledby="work-title" className="bg-white">
      <div className="mx-auto flex max-w-290 flex-col gap-8 px-5 py-18 lg:px-10">
        <SectionHeading id="work-title" title="Selected work" description="Responsive front-end projects. Choose a project by name, or use the arrows." />

        <Slides page={page} onChange={setPage} pages={projects.map((project) => <ProjectCard key={project.id} project={project} />)} />

        <Pagination page={page} pageCount={pageCount} onChange={setPage} label="project" names={projects.map((project) => project.name)} />

        <Button variant="secondary" href={profile.github} external className="self-center">
          See all projects on GitHub <ExternalIcon />
        </Button>
      </div>
    </section>
  )
}
