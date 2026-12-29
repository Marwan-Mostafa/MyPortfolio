import { useLanguage } from '../../i18n/language.js'
import { MoonIcon, SunIcon } from '../ui/icons.jsx'

const modes = [
  { id: 'light', ModeIcon: SunIcon },
  { id: 'dark', ModeIcon: MoonIcon },
]

// Both modes side by side, with the one in use raised. The header's icon button does the same on wide screens.
export default function ThemeSwitch({ theme, setTheme }) {
  const { t } = useLanguage()

  return (
    <div role="group" aria-label={t.theme.label} className="grid grid-cols-2 gap-1 rounded-[10px] bg-tint p-1">
      {modes.map(({ id, ModeIcon }) => (
        <button
          key={id}
          type="button"
          aria-pressed={theme === id}
          onClick={() => setTheme(id)}
          className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg px-2 font-semibold text-slate transition-colors aria-pressed:bg-paper aria-pressed:text-ink aria-pressed:shadow-sm forced-colors:aria-pressed:outline-2"
        >
          <ModeIcon /> {t.theme[id]}
        </button>
      ))}
    </div>
  )
}
