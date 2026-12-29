import { useLanguage } from '../../i18n/language.js'
import { FigmaIcon } from '../ui/brandIcons.jsx'
import { ExternalIcon } from '../ui/icons.jsx'
import Screenshot from '../ui/Screenshot.jsx'
import TextLink from '../ui/TextLink.jsx'

// A project shown as a picture and a name. The whole tile opens the live demo.
export default function ProjectTile({ project }) {
  const { t } = useLanguage()
  const { name, image, demoUrl, figmaUrl } = project

  return (
    <li className="flex min-w-0 flex-col items-start gap-0.5">
      <a href={demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t.work.demo}: ${name}`} className="engage flex w-full flex-col gap-3 font-semibold lg:text-lg">
        <Screenshot src={image} alt="" />
        <span lang="en" className="flex items-center justify-between gap-2">
          <span className="draw [--rest:0%]">{name}</span>
          <ExternalIcon />
        </span>
      </a>
      {figmaUrl && (
        <TextLink href={figmaUrl} external before={<FigmaIcon />} aria-label={`${t.work.figma}: ${name}`}>
          {t.work.figma}
        </TextLink>
      )}
    </li>
  )
}
