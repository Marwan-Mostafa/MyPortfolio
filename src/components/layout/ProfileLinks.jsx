import { profileLinks } from '../../data/profile.js'
import { useLanguage } from '../../i18n/language.js'
import { FacebookIcon, GitHubIcon, InstagramIcon, LinkedInIcon, TikTokIcon } from '../ui/brandIcons.jsx'

const icons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  tiktok: TikTokIcon,
}

// The colour that fills each link when it is engaged.
const fills = {
  github: '[--sweep:#ffffff] engaged:text-[#1d2633]',
  linkedin: '[--sweep:#0a66c2]',
  instagram: '[--sweep:linear-gradient(45deg,#c2410c,#c13584_55%,#833ab4)]',
  facebook: '[--sweep:#0b5fd9]',
  tiktok: '[--sweep:#000000]',
}

export default function ProfileLinks() {
  const { t } = useLanguage()

  return (
    <nav aria-label={t.footer.profiles} dir="ltr" className="flex border-b border-white/16 lg:pt-7">
      {profileLinks.map(({ id, name, url }) => {
        const BrandIcon = icons[id]
        return (
          <a
            key={id}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={`engage sweep flex min-h-23 min-w-0 flex-1 flex-col items-center justify-center gap-2 text-[13px] font-semibold -outline-offset-3 lg:min-h-21 lg:flex-row lg:gap-3 lg:rounded-t-lg lg:text-lg ${fills[id]}`}
          >
            {/* One height for all, so the names line up. */}
            <span className="flex h-6 items-center">
              <BrandIcon />
            </span>
            {name}
          </a>
        )
      })}
    </nav>
  )
}
