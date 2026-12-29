import { useEffect, useRef, useState } from 'react'
import { navIds } from '../../data/navigation.js'
import { useLanguage } from '../../i18n/language.js'
import Button from '../ui/Button.jsx'
import { CloseIcon, MailIcon, MenuIcon, MoonIcon, SunIcon } from '../ui/icons.jsx'

export default function MobileMenu({ active, theme, toggleTheme }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const menuRef = useRef(null)

  // While open, the menu closes on Escape, on a press outside it, and when the screen gets wide.
  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current.focus()
    }
    const onPointerDown = (event) => {
      if (!menuRef.current.contains(event.target)) setOpen(false)
    }
    const wide = window.matchMedia('(min-width: 1024px)')
    const onWiden = () => wide.matches && setOpen(false)

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    wide.addEventListener('change', onWiden)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      wide.removeEventListener('change', onWiden)
    }
  }, [open])

  // Tabbing out of the menu closes it. Safari reports no target for a tap on a link, so ignore that case.
  const onBlur = (event) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }

  return (
    <div ref={menuRef} className="lg:hidden" onBlur={onBlur}>
      <button
        ref={toggleRef}
        type="button"
        className="engage -me-2 flex size-11 cursor-pointer items-center justify-center rounded-lg transition-colors engaged:bg-tint"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t.header.closeMenu : t.header.openMenu}
        onClick={() => setOpen(!open)}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      {/* `hidden` removes closed links from view and from the keyboard order. */}
      <div id="mobile-menu" hidden={!open} className="absolute inset-x-0 top-full z-10 max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-b border-mist bg-surface px-5 pt-3 pb-7 shadow-lg">
        <nav aria-label={t.header.mobile} className="flex flex-col">
          {navIds.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              className="display py-3 font-heading text-[34px] leading-tight font-bold tracking-[-0.03em] aria-[current]:text-accent"
              onClick={() => setOpen(false)}
            >
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <button type="button" onClick={toggleTheme} className="engage mt-2 flex min-h-12 cursor-pointer items-center gap-2.5 text-[17px] font-semibold">
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          {theme === 'dark' ? t.header.toLight : t.header.toDark}
        </button>

        <Button href="#contact" className="mt-3 w-full" onClick={() => setOpen(false)}>
          <MailIcon /> {t.nav.contact}
        </Button>
      </div>
    </div>
  )
}
