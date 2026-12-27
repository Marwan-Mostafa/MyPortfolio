import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'
import Chip from '../ui/Chip.jsx'
import { CodeIcon, ExternalIcon, FrameIcon } from '../ui/icons.jsx'
import { useLanguage } from '../../i18n/language.js'

export default function ProjectCard({ project }) {
  const { t, pick } = useLanguage()
  const { name, description, stack, image, demoUrl, codeUrl, figmaUrl } = project

  return (
    <Card as="article" className="flex h-full flex-col lg:min-h-95 lg:flex-row">
      <div className="relative aspect-[16/10] min-w-0 bg-mist lg:aspect-auto lg:flex-1">
        <img src={image} alt={t.work.screenshot(name)} width="1200" height="750" loading="lazy" className="absolute inset-0 size-full object-cover object-top" />
      </div>

      <div className="flex flex-col justify-center gap-4 p-5 lg:w-105 lg:p-8">
        <h3 className="font-heading text-3xl font-extrabold tracking-tight">{name}</h3>
        <p className="leading-relaxed text-slate">{pick(description)}</p>
        <ul aria-label={t.work.builtWith} className="flex flex-wrap gap-2">
          {stack.map((tool) => (
            <Chip key={tool}>{tool}</Chip>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <Button href={demoUrl} external aria-label={`${t.work.demo}: ${name}`}>
            {t.work.demo} <ExternalIcon />
          </Button>
          <Button variant="secondary" href={codeUrl} external aria-label={`${t.work.code}: ${name}`}>
            {t.work.code} <CodeIcon />
          </Button>
          {figmaUrl && (
            <Button variant="text" href={figmaUrl} external className="px-2!" aria-label={`${t.work.figma}: ${name}`}>
              <FrameIcon /> {t.work.figma}
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
