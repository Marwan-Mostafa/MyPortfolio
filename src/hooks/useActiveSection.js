import { useEffect, useState } from 'react'

// The id of the section being read, or null while the hero is on screen.
export default function useActiveSection(ids) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    const update = () => {
      // At the very bottom the last section may be too short to reach the line below.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const line = window.innerHeight * 0.4
      const passed = ids.filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= line)
      // Nothing is highlighted before the visitor scrolls, however tall the screen is.
      setActive(window.scrollY === 0 ? null : atBottom ? ids.at(-1) : (passed.at(-1) ?? null))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return active
}
