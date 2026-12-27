import { profile } from '../../data/profile.js'
import { navLinks } from '../../data/navigation.js'
import Button from '../ui/Button.jsx'
import MobileMenu from './MobileMenu.jsx'

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-mist bg-white">
      <div className="relative mx-auto flex min-h-18 max-w-290 items-center justify-between gap-4 px-5 lg:px-10">
        <a href="#top" className="flex min-h-11 items-center gap-3 font-name text-[17px] font-bold whitespace-nowrap md:text-[19px]">
          <span aria-hidden="true" className="hidden size-9 items-center justify-center rounded-control bg-ink text-[15px] text-white md:flex">
            MM
          </span>
          {profile.name}
        </a>

        <nav aria-label="Primary" className="hidden gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="flex min-h-11 min-w-11 items-center justify-center text-[15px] font-semibold text-slate hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <Button href="#contact" className="max-md:hidden!">
          Contact me
        </Button>
        <MobileMenu />
      </div>
    </header>
  )
}
