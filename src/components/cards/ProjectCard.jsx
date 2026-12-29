import { useLanguage } from '../../i18n/language.js'
import { FigmaIcon, GitHubIcon } from '../ui/brandIcons.jsx'
import { ExternalIcon } from '../ui/icons.jsx'
import Screenshot from '../ui/Screenshot.jsx'
import TextLink from '../ui/TextLink.jsx'

// A project shown in full. With `wide`, the picture and the text sit side by side on large screens.
export default function ProjectCard({ project, wide = false }) {
  const { t, pick } = useLanguage()
  const { name, description, stack, image, demoUrl, codeUrl, figmaUrl } = project

  return (
    <article className={`engage flex min-w-0 flex-col gap-5 ${wide ? 'lg:flex-row lg:items-center lg:gap-14' : 'lg:gap-6.5'}`}>
      {/* The same address as "Live demo", so the keyboard and screen readers meet it only once. */}
      <a href={demoUrl} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className={wide ? 'min-w-0 lg:flex-[1.75]' : ''}>
        <Screenshot src={image} alt="" />
      </a>

      <div className={`flex min-w-0 flex-col items-start gap-3 ${wide ? 'lg:flex-1' : ''}`}>
        <h3 lang="en" className={`font-heading text-[28px] leading-tight font-bold tracking-[-0.02em] ${wide ? 'lg:text-[44px]' : 'lg:text-[30px]'}`}>
          {name}
        </h3>
        <p className="text-lg leading-relaxed text-pretty text-slate rtl:leading-[1.8]">{pick(description)}</p>
        <p className="font-semibold">
          <span className="sr-only">{t.work.builtWith}: </span>
          {stack.join(pick({ en: ', ', ar: '، ' }))}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <TextLink href={demoUrl} external after={<ExternalIcon />} aria-label={`${t.work.demo}: ${name}`}>
            {t.work.demo}
          </TextLink>
          <TextLink href={codeUrl} external before={<GitHubIcon />} aria-label={`${t.work.code}: ${name}`}>
            {t.work.code}
          </TextLink>
          {figmaUrl && (
            <TextLink href={figmaUrl} external before={<FigmaIcon />} aria-label={`${t.work.figma}: ${name}`}>
              {t.work.figma}
            </TextLink>
          )}
        </div>
      </div>
    </article>
  )
}
