import { useCallback, useEffect, useRef } from 'react'
import { profile } from '../../data/profile.js'
import { usePointerTilt } from '../../hooks/usePointerTilt.js'
import { useLanguage } from '../../i18n/language.js'
import Welcome from './Welcome.jsx'

const handle = 'portrait-handle absolute -top-1.5 size-3.5 border-2 border-brand bg-white'
const readingTime = 4500

// The portrait has no background: it stands on the section's bottom edge, in front of a selected layer.
// Hover, or a tap, opens a design canvas behind it and a welcome message. See styles/portrait.css.
export default function HeroPortrait() {
  const { t } = useLanguage()
  const { ref, follow, rest, handlers } = usePointerTilt()
  const timer = useRef(0)

  const play = useCallback(() => {
    ref.current.dataset.live = ''
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      delete ref.current.dataset.live
      rest()
    }, readingTime)
  }, [ref, rest])

  // Welcomes the visitor once, after the portrait has arrived.
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timer.current = setTimeout(play, 1000)
    }
    return () => clearTimeout(timer.current)
  }, [play])

  // A finger has no hover, so a tap plays the effect.
  const tap = (event) => {
    if (event.pointerType === 'mouse') return
    follow(event)
    play()
  }

  return (
    <div
      ref={ref}
      {...handlers}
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
      <Welcome />
    </div>
  )
}
