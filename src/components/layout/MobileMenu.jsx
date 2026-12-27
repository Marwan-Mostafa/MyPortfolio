import { useEffect, useRef, useState } from 'react'
import { navLinks } from '../../data/navigation.js'
import { CloseIcon, MenuIcon } from '../ui/icons.jsx'

export default function MobileMenu() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)

  // Escape closes the menu and returns focus to the button that opened it.
  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current.focus()
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <div className="md:hidden">
      <button
        ref={toggleRef}
        type="button"
        className="flex size-11 cursor-pointer items-center justify-center rounded-control hover:bg-tint"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      {/* `hidden` removes closed links from view and from the keyboard order. */}
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="absolute inset-x-0 top-full z-10 border-b border-mist bg-white px-5 py-2 shadow-lg">
        {[...navLinks, { href: '#contact', label: 'Contact me' }].map((link) => (
          <a key={link.href} href={link.href} className="flex min-h-11 items-center font-semibold" onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  )
}
