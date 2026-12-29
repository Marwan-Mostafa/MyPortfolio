import { useEffect, useRef } from 'react'
import { profile } from '../../data/profile.js'
import { useLanguage } from '../../i18n/language.js'

const handle = 'portrait-handle absolute -top-1.5 size-3.5 border-2 border-brand bg-white'
const tapDuration = 1100

// The portrait has no background: it stands on the section's bottom edge, in front of a selected layer.
// The layer and the portrait lean with the pointer. The position goes straight to CSS variables,
// so moving the mouse never re-renders the page. The effect itself is in styles/portrait.css.
export default function HeroPortrait() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  const follow = (event) => {
    const box = ref.current.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width
    const y = (event.clientY - box.top) / box.height
    const { style } = ref.current
    style.setProperty('--x', (x * 2 - 1).toFixed(3))
    style.setProperty('--y', (y * 2 - 1).toFixed(3))
    style.setProperty('--at', `${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%`)
  }

  const rest = () => {
    ref.current.style.setProperty('--x', 0)
    ref.current.style.setProperty('--y', 0)
  }

  // A finger has no hover, so a tap plays the effect once.
  const tap = (event) => {
    if (event.pointerType === 'mouse') return
    follow(event)
    ref.current.dataset.live = ''
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      delete ref.current.dataset.live
      rest()
    }, tapDuration)
  }

  return (
    <div
      ref={ref}
      onPointerMove={(event) => event.pointerType === 'mouse' && follow(event)}
      onPointerLeave={(event) => event.pointerType === 'mouse' && rest()}
      onPointerDown={tap}
      className="portrait engage relative mx-auto flex w-full max-w-120 items-end justify-center lg:mx-0 lg:max-w-140 lg:flex-[0_1_35rem]"
    >
      {/* It reaches below the section, which cuts it off, so no gap shows when it leans. */}
      <div aria-hidden="true" className="portrait-layer absolute inset-x-3.5 top-[34%] -bottom-8 bg-backdrop outline-2 -outline-offset-2 outline-frame lg:inset-x-6 lg:top-[28%]">
        <span className={`${handle} -left-1.5`} />
        <span className={`${handle} -right-1.5`} />
      </div>
      <img
        src={profile.portrait}
        alt={t.hero.portrait}
        width="833"
        height="968"
        fetchPriority="high"
        draggable="false"
        className="portrait-photo relative h-auto w-[92%] lg:w-[94%]"
      />
    </div>
  )
}
