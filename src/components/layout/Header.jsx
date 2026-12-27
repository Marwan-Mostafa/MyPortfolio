import { useEffect, useRef } from 'react'
import { navIds, sectionIds } from '../../data/navigation.js'
import { profile } from '../../data/profile.js'
import useActiveSection from '../../hooks/useActiveSection.js'
import useTheme from '../../hooks/useTheme.js'
import { useLanguage } from '../../i18n/language.js'
import SearchDialog from '../search/SearchDialog.jsx'
import Button from '../ui/Button.jsx'
import { MoonIcon, SearchIcon, SunIcon } from '../ui/icons.jsx'
import MobileMenu from './MobileMenu.jsx'

const iconButton =
  'flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-control text-sm font-semibold hover:bg-tint min-[400px]:size-11'

export default function Header() {
  const { t, toggleLanguage, lang } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const searchRef = useRef(null)
  const active = useActiveSection(sectionIds)

  const openSearch = () => {
    if (!searchRef.current.open) searchRef.current.showModal()
  }

  useEffect(() => {
    const onKeyDown = (event) => {
      // event.code stays the same on an Arabic keyboard layout.
      if (!(event.ctrlKey || event.metaKey) || event.code !== 'KeyK') return
      event.preventDefault()
      if (!searchRef.current.open) searchRef.current.showModal()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="sticky top-0 z-10 border-b border-mist bg-surface">
      <div className="relative mx-auto flex min-h-18 max-w-290 items-center justify-between gap-2 px-3 min-[400px]:px-5 lg:px-10">
        <a href="#top" className="flex min-h-11 items-center gap-3 font-name text-[15px] font-bold whitespace-nowrap min-[400px]:text-[17px] lg:text-[19px]">
          <span aria-hidden="true" className="hidden size-9 items-center justify-center rounded-control bg-ink text-[15px] text-paper md:flex">
            MM
          </span>
          <span lang="en">{profile.name}</span>
        </a>

        <nav aria-label={t.header.primary} className="hidden gap-8 lg:flex">
          {navIds.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              className="flex min-h-11 min-w-11 items-center justify-center border-b-2 border-transparent text-[15px] font-semibold text-slate hover:text-ink aria-[current]:border-accent aria-[current]:text-ink"
            >
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center">
          <button type="button" className={iconButton} aria-label={t.header.search} title={t.header.search} onClick={openSearch}>
            <SearchIcon />
          </button>
          <button type="button" className={iconButton} aria-label={theme === 'dark' ? t.header.toLight : t.header.toDark} title={theme === 'dark' ? t.header.toLight : t.header.toDark} onClick={toggleTheme}>
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button type="button" lang={lang === 'en' ? 'ar' : 'en'} className={iconButton} aria-label={t.header.switchLanguage} title={t.header.switchLanguage} onClick={toggleLanguage}>
            {t.header.otherLanguage}
          </button>
          <span aria-hidden="true" className="mx-3 hidden h-6 w-px bg-mist lg:block" />
          <Button
            href="#contact"
            aria-current={active === 'contact' ? 'location' : undefined}
            className="aria-[current]:outline-2 aria-[current]:outline-offset-2 aria-[current]:outline-accent max-lg:hidden!"
          >
            {t.nav.contact}
          </Button>
          <MobileMenu active={active} />
        </div>
      </div>

      <SearchDialog ref={searchRef} theme={theme} toggleTheme={toggleTheme} />
    </header>
  )
}
