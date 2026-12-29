import { useState } from 'react'
import { sectionIds } from '../../data/navigation.js'
import { profile, profileLinks } from '../../data/profile.js'
import { projects } from '../../data/projects.js'
import { useLanguage } from '../../i18n/language.js'
import { strings } from '../../i18n/strings.js'
import { CloseIcon } from '../ui/icons.jsx'

// Lets "اعمالي" find "أعمالي": drops hamzas and vowel marks and unifies look-alike endings.
const plain = (text) =>
  text.toLowerCase().normalize('NFKD').replace(/[\u064B-\u065F\u0670]/g, '').replace(/ة/g, 'ه').replace(/ى/g, 'ي')

// Other words people type to reach a section.
const also = {
  work: 'projects portfolio مشاريع',
  about: 'skills experience مهارات خبرة',
  certificates: 'courses alx coursera دورات شهادة',
  contact: 'hire message form راسلني',
}

const openTab = (url) => window.open(url, '_blank', 'noopener,noreferrer')

function goTo(id) {
  // Wait for the dialog to close, or it would take the focus back.
  setTimeout(() => {
    const section = document.getElementById(id)
    section.setAttribute('tabindex', '-1')
    section.focus({ preventScroll: true })
    section.scrollIntoView()
    window.history.replaceState(null, '', `#${id}`)
  })
}

const writeTo = (address) => window.location.assign(`mailto:${address}`)

function download(url) {
  const link = document.createElement('a')
  link.href = url
  link.download = 'Marwan-Mostafa-CV.pdf'
  link.click()
}

// A native modal dialog: the browser traps the focus, closes it on Escape and restores the focus.
export default function SearchDialog({ ref: dialogRef, theme, toggleTheme }) {
  const { t, toggleLanguage } = useLanguage()
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)

  // `words` holds both languages, so either one can be typed.
  const both = (read) => `${read(strings.en)} ${read(strings.ar)}`
  const items = [
    ...sectionIds.map((id) => ({ id, kind: 'section', label: t.nav[id], words: `${both((s) => s.nav[id])} ${also[id]}`, run: () => goTo(id) })),
    ...projects.map((p) => ({ id: p.id, kind: 'project', label: p.name, words: both((s) => s.work.demo), run: () => openTab(p.demoUrl) })),
    { id: 'cv', kind: 'link', label: t.hero.cv, words: `cv resume ${both((s) => s.hero.cv)}`, run: () => download(profile.cvUrl) },
    { id: 'email', kind: 'link', label: t.search.email, words: `${profile.email} ${both((s) => s.search.email)}`, run: () => writeTo(profile.email) },
    ...profileLinks.map(({ id, name, url }) => ({ id, kind: 'link', label: name, words: '', run: () => openTab(url) })),
    { id: 'theme', kind: 'setting', label: theme === 'dark' ? t.header.toLight : t.header.toDark, words: both((s) => `${s.header.toDark} ${s.header.toLight}`), run: toggleTheme },
    { id: 'language', kind: 'setting', label: t.header.switchLanguage, words: 'arabic english العربية language', run: toggleLanguage },
  ]

  const needle = plain(query.trim())
  const found = items.filter((item) => plain(`${item.label} ${item.words}`).includes(needle))
  const current = Math.min(selected, found.length - 1)

  const run = (item) => {
    dialogRef.current.close()
    item.run()
  }

  const onKeyDown = (event) => {
    // Enter and the arrows belong to the input method while it is composing a word.
    if (event.nativeEvent.isComposing) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      const next = (current + step + found.length) % found.length || 0
      setSelected(next)
      document.getElementById(`result-${found[next]?.id}`)?.scrollIntoView({ block: 'nearest' })
    } else if (event.key === 'Enter' && found[current]) {
      event.preventDefault()
      run(found[current])
    }
  }

  const reset = () => {
    setQuery('')
    setSelected(0)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={t.search.title}
      onClose={reset}
      // A press on the dimmed area lands on the dialog element itself.
      onClick={(event) => event.target === dialogRef.current && dialogRef.current.close()}
      className="mx-auto mt-[12vh] w-[min(560px,calc(100vw-24px))] rounded-card border border-mist bg-paper p-0 text-ink shadow-2xl backdrop:bg-black/60"
    >
      <div className="flex items-center gap-2 p-3 pb-1">
        {/* showModal() focuses the first control, which is this one. */}
        <input
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="search-results"
          aria-activedescendant={found[current] ? `result-${found[current].id}` : undefined}
          aria-label={t.search.placeholder}
          placeholder={t.search.placeholder}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setSelected(0)
          }}
          onKeyDown={onKeyDown}
          className="min-h-13 min-w-0 flex-1 rounded-control border-2 border-accent bg-transparent px-3.5 text-lg"
        />
        <button type="button" aria-label={t.search.close} onClick={() => dialogRef.current.close()} className="engage flex size-11 cursor-pointer items-center justify-center rounded-lg transition-colors engaged:bg-tint">
          <CloseIcon />
        </button>
      </div>

      <ul id="search-results" role="listbox" aria-label={t.search.title} className="max-h-[55dvh] overflow-y-auto p-2">
        {found.map((item, index) => (
          <li
            key={item.id}
            id={`result-${item.id}`}
            role="option"
            aria-selected={index === current}
            onClick={() => run(item)}
            onMouseMove={() => setSelected(index)}
            className="group flex min-h-12 cursor-pointer items-center justify-between gap-4 rounded-control px-4 text-[17px] font-semibold aria-selected:bg-brand aria-selected:text-white forced-colors:aria-selected:outline-2"
          >
            <span>{item.label}</span>
            <span className="text-[15px] font-normal text-slate group-aria-selected:text-white">{t.search.kinds[item.kind]}</span>
          </li>
        ))}
      </ul>
      {/* Always in the page, so screen readers announce the text when it appears. */}
      <p role="status" className="px-5 text-slate not-empty:pb-4">
        {found.length === 0 && t.search.empty}
      </p>
    </dialog>
  )
}
