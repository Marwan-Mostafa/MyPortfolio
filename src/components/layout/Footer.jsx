import { profile } from '../../data/profile.js'
import { useLanguage } from '../../i18n/language.js'
import { ArrowUpIcon } from '../ui/icons.jsx'
import TextLink from '../ui/TextLink.jsx'
import ProfileLinks from './ProfileLinks.jsx'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-footer text-white">
      <div className="container-page">
        <ProfileLinks />
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-5.5">
          <bdi>
            © {new Date().getFullYear()} {profile.name}
          </bdi>
          <TextLink href="#top" after={<ArrowUpIcon />} className="text-base">
            {t.footer.top}
          </TextLink>
        </div>
      </div>
    </footer>
  )
}
