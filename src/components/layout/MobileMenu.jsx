import { useEffect, useRef, useState } from 'react'
import { navIds } from '../../data/navigation.js'
import { useLanguage } from '../../i18n/language.js'
import Button from '../ui/Button.jsx'
import { ChevronIcon, CloseIcon, MailIcon, MenuIcon } from '../ui/icons.jsx'
import ThemeSwitch from './ThemeSwitch.jsx'

export default function MobileMenu({ active, theme, setTheme }) {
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

      {/* Dims the page. A press on it closes the menu. */}
      {open && <div aria-hidden="true" className="menu-shade fixed inset-x-0 top-17 bottom-0 bg-black/50" onClick={() => setOpen(false)} />}

      {/* `hidden` removes closed links from view and from the keyboard order. */}
      <div id="mobile-menu" hidden={!open} className="menu-panel absolute inset-x-0 top-full max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-b border-mist bg-paper shadow-xl">
        <div className="container-page flex flex-col gap-6 pt-3 pb-6 md:pb-3">
          <nav aria-label={t.header.mobile}>
            <ul className="divide-y divide-mist">
              {navIds.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? 'location' : undefined}
                    className="display group flex min-h-15 items-center justify-between font-heading text-xl font-bold tracking-[-0.02em] transition-colors aria-[current]:text-accent engaged:text-accent"
                    onClick={() => setOpen(false)}
                  >
                    {t.nav[id]}
                    <span className="text-slate group-aria-[current]:text-accent rtl:-scale-x-100">
                      <ChevronIcon />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* From 768px up, the header itself has these two. */}
          <div className="flex flex-col gap-6 md:hidden">
            <ThemeSwitch theme={theme} setTheme={setTheme} />
            <Button href="#contact" className="w-full" onClick={() => setOpen(false)}>
              <MailIcon /> {t.nav.contact}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
