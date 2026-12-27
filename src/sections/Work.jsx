import ProjectCard from '../components/cards/ProjectCard.jsx'
import Button from '../components/ui/Button.jsx'
import Pagination from '../components/ui/Pagination.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { ExternalIcon } from '../components/ui/icons.jsx'
import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'
import usePagination from '../hooks/usePagination.js'

export default function Work() {
  const { page, pageCount, pageItems, setPage } = usePagination(projects, 1)

  return (
    <section id="work" aria-labelledby="work-title" className="bg-white">
      <div className="mx-auto flex max-w-290 flex-col gap-8 px-5 py-18 lg:px-10">
        <SectionHeading id="work-title" title="Selected work" description="Responsive front-end projects. Use the arrows or page numbers to browse them." />

        {pageItems.map((project) => (
          // The key restarts the slide animation each time the project changes.
          <div key={project.id} className="motion-safe:animate-slide-in">
            <ProjectCard project={project} />
          </div>
        ))}

        <Pagination page={page} pageCount={pageCount} onChange={setPage} label="project" />

        <Button variant="secondary" href={profile.github} external className="self-center">
          See all projects on GitHub <ExternalIcon />
        </Button>
      </div>
    </section>
  )
}
