import { useEffect, useRef } from 'react'
import { navIds, sectionIds } from '../../data/navigation.js'
import { profile } from '../../data/profile.js'
import useActiveSection from '../../hooks/useActiveSection.js'
import useTheme from '../../hooks/useTheme.js'
import { useLanguage } from '../../i18n/language.js'
import SearchDialog from '../search/SearchDialog.jsx'
import Button from '../ui/Button.jsx'
import { GlobeIcon, MailIcon, MoonIcon, SearchIcon, SunIcon } from '../ui/icons.jsx'
import MobileMenu from './MobileMenu.jsx'

const control =
  'engage flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[15px] transition-colors active:scale-97 engaged:bg-tint'

const isApple = /Mac|iPhone|iPad/.test(navigator.platform)
const shortcut = isApple ? '⌘K' : 'Ctrl K'

export default function Header() {
  const { t, pick, toggleLanguage, lang } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const searchRef = useRef(null)
  const active = useActiveSection(sectionIds)
  const themeLabel = theme === 'dark' ? t.header.toLight : t.header.toDark

  const openSearch = () => {
    if (!searchRef.current.open) searchRef.current.showModal()
  }

  useEffect(() => {
    const onKeyDown = (event) => {
      // Shift and Alt combinations belong to the browser or the keyboard layout.
      if (!(event.ctrlKey || event.metaKey) || event.shiftKey || event.altKey) return
      // On an Arabic layout the letter is not Latin, so go by the key's position.
      const isK = /^[a-z]$/i.test(event.key) ? event.key.toLowerCase() === 'k' : event.code === 'KeyK'
      if (!isK) return
      event.preventDefault()
      if (searchRef.current.open) searchRef.current.close()
      else searchRef.current.showModal()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="sticky top-0 z-10 border-b border-mist bg-paper">
      <div className="container-page relative flex min-h-17 items-center justify-between gap-2 lg:min-h-21">
        <a href="#top" className="flex min-h-11 items-center gap-2.5 whitespace-nowrap lg:gap-3">
          <span aria-hidden="true" className="hidden size-9.5 items-center justify-center rounded-[10px] bg-brand font-heading text-sm font-bold tracking-[-0.04em] text-white min-[360px]:flex lg:size-11 lg:text-base">
            MM
          </span>
          <span className="flex flex-col gap-1">
            <span lang="en" className="font-heading text-[15px] leading-none font-bold tracking-[-0.02em] lg:text-[17px]">
              {profile.name}
            </span>
            <span className="hidden text-sm leading-tight text-slate lg:block">{pick(profile.role)}</span>
          </span>
        </a>

        <nav aria-label={t.header.primary} className="hidden lg:flex xl:gap-1">
          {navIds.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              className="engage bar flex min-h-11 items-center px-4 font-semibold transition-colors aria-[current]:text-accent engaged:text-accent"
            >
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center lg:gap-1 xl:gap-2">
          <button
            type="button"
            className={`${control} w-11 gap-2.5 text-ink lg:w-auto lg:border lg:border-mist lg:bg-surface lg:px-3 lg:text-slate lg:engaged:border-frame lg:engaged:text-ink`}
            aria-label={t.header.search}
            aria-keyshortcuts="Control+K Meta+K"
            onClick={openSearch}
          >
            <SearchIcon />
            <span className="hidden lg:inline">{t.header.search}</span>
            <kbd dir="ltr" className="hidden rounded-[5px] border border-mist bg-paper px-1.5 py-0.5 font-sans text-[13px] font-semibold text-slate xl:inline">
              {shortcut}
            </kbd>
          </button>
          <button
            type="button"
            lang={lang === 'ar' ? 'en' : undefined}
            className={`${control} min-w-11 gap-1.5 font-semibold lg:px-3`}
            aria-label={t.header.switchLanguage}
            title={t.header.switchLanguage}
            onClick={toggleLanguage}
          >
            <span className="hidden lg:inline">
              <GlobeIcon />
            </span>
            {t.header.otherLanguage}
          </button>
          {/* On phones the theme switch is inside the menu. */}
          <button type="button" className={`${control} w-11 max-lg:hidden`} aria-label={themeLabel} title={themeLabel} onClick={toggleTheme}>
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <Button
            href="#contact"
            aria-current={active === 'contact' ? 'location' : undefined}
            className="ms-1 min-h-11! rounded-lg! px-4! text-base! aria-[current]:outline-2 aria-[current]:outline-offset-2 aria-[current]:outline-frame max-lg:hidden!"
          >
            <MailIcon /> {t.nav.contact}
          </Button>
          <MobileMenu active={active} theme={theme} toggleTheme={toggleTheme} />
        </div>
      </div>

      <SearchDialog ref={searchRef} theme={theme} toggleTheme={toggleTheme} />
    </header>
  )
}
