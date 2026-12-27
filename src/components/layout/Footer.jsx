import { profile } from '../../data/profile.js'
import { useLanguage } from '../../i18n/language.js'

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="border-t border-white/15 bg-panel text-on-panel">
      <div className="mx-auto flex max-w-290 flex-wrap items-center justify-between gap-2 px-5 py-4 text-sm lg:px-10">
        <span>
          <bdi>
            © {new Date().getFullYear()} {profile.name}
          </bdi>
        </span>
        <a href="#top" className="inline-flex min-h-11 items-center text-white underline underline-offset-4 focus-visible:outline-white">
          {t.footer.top}
        </a>
      </div>
    </footer>
  )
}
