import { useEffect, useRef, useState } from 'react'
import { sectionIds } from '../../data/navigation.js'
import { useLanguage } from '../../i18n/language.js'
import { CloseIcon, MenuIcon } from '../ui/icons.jsx'

export default function MobileMenu({ active }) {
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
        className="flex size-10 cursor-pointer items-center justify-center rounded-control hover:bg-tint min-[400px]:size-11"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t.header.closeMenu : t.header.openMenu}
        onClick={() => setOpen(!open)}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      {/* `hidden` removes closed links from view and from the keyboard order. */}
      <nav id="mobile-menu" aria-label={t.header.mobile} hidden={!open} className="absolute inset-x-0 top-full z-10 border-b border-mist bg-surface px-5 py-2 shadow-lg">
        {sectionIds.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? 'location' : undefined}
            className="flex min-h-11 items-center font-semibold aria-[current]:text-accent"
            onClick={() => setOpen(false)}
          >
            {t.nav[id]}
          </a>
        ))}
      </nav>
    </div>
  )
}
