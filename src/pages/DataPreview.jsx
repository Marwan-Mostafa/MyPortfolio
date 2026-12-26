import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Chip from '../components/ui/Chip.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { CodeIcon, ExternalIcon } from '../components/ui/icons.jsx'
import { courses, featuredCertificate } from '../data/certificates.js'
import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'
import { skillGroups } from '../data/skills.js'

// A plain view of every data file, to proofread the content. Stages 4 and 5 design the real sections.
export default function DataPreview() {
  const certificates = [featuredCertificate, ...courses]

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-10 px-5 pb-16">
      <SectionHeading title="Content" description="Everything below comes from the files in src/data." />

      <Card className="flex flex-col gap-4 p-6 sm:flex-row">
        <img src={profile.portrait} alt={profile.name} className="h-40 w-32 rounded-control object-cover" />
        <div className="flex flex-col gap-2">
          <h3 className="font-heading text-xl font-bold">
            {profile.name}, {profile.role}
          </h3>
          <p className="text-slate">{profile.intro}</p>
          <p className="text-slate">{profile.about}</p>
          <p className="flex flex-wrap gap-3">
            <Button variant="text" href={`mailto:${profile.email}`}>
              {profile.email}
            </Button>
            <Button variant="text" href={profile.github} external>
              GitHub
            </Button>
            <Button variant="text" href={profile.linkedin} external>
              LinkedIn
            </Button>
          </p>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {projects.map((project) => (
          <Card as="article" key={project.id} className="flex flex-col gap-3 p-6">
            <h3 className="font-heading text-xl font-bold">{project.name}</h3>
            <p className="text-slate">{project.description}</p>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((tool) => (
                <Chip key={tool}>{tool}</Chip>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2">
              <Button href={project.demoUrl} external>
                Live demo <ExternalIcon />
              </Button>
              <Button variant="secondary" href={project.codeUrl} external>
                Source code <CodeIcon />
              </Button>
              {project.figmaUrl && (
                <Button variant="text" href={project.figmaUrl} external>
                  Figma design
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((certificate) => (
          <li key={certificate.id}>
            <Card className="flex h-full flex-col gap-2 p-4">
              <img
                src={certificate.image}
                alt={`${certificate.title} certificate`}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-control bg-tint object-contain"
              />
              <h3 className="font-heading font-bold">{certificate.title}</h3>
              <p className="text-sm text-slate">
                {certificate.provider}, {certificate.date}
              </p>
              {certificate.url && (
                <Button variant="text" href={certificate.url} external className="mt-auto self-start px-0!">
                  {certificate.linkLabel} <ExternalIcon />
                </Button>
              )}
            </Card>
          </li>
        ))}
      </ul>

      <dl className="divide-y divide-mist">
        {skillGroups.map((group) => (
          <div key={group.title} className="flex flex-wrap gap-x-8 gap-y-1 py-4">
            <dt className="w-52 font-semibold">{group.title}</dt>
            <dd className="text-slate">{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
