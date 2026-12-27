import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'
import Chip from '../ui/Chip.jsx'
import { CodeIcon, ExternalIcon, FrameIcon } from '../ui/icons.jsx'

export default function ProjectCard({ project }) {
  const { name, description, stack, image, demoUrl, codeUrl, figmaUrl } = project

  return (
    <Card as="article" className="flex flex-col lg:min-h-95 lg:flex-row">
      <div className="flex aspect-[16/10] min-w-0 items-center justify-center bg-mist lg:aspect-auto lg:flex-1">
        {image ? (
          <img src={image} alt={`Screenshot of ${name}`} className="size-full object-cover" />
        ) : (
          <p>{name} screenshot</p>
        )}
      </div>

      <div className="flex flex-col justify-center gap-4 p-5 lg:w-105 lg:p-8">
        <h3 className="font-heading text-3xl font-extrabold tracking-tight">{name}</h3>
        <p className="leading-relaxed text-slate">{description}</p>
        <ul aria-label="Built with" className="flex flex-wrap gap-2">
          {stack.map((tool) => (
            <Chip key={tool}>{tool}</Chip>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <Button href={demoUrl} external aria-label={`${name} live demo`}>
            Live demo <ExternalIcon />
          </Button>
          <Button variant="secondary" href={codeUrl} external aria-label={`${name} source code`}>
            Source code <CodeIcon />
          </Button>
          {figmaUrl && (
            <Button variant="text" href={figmaUrl} external className="px-2!" aria-label={`${name} Figma design`}>
              <FrameIcon /> Figma design
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
