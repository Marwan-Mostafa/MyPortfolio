import { useEffect } from 'react'

// Sets data-seen on an element, once, when it scrolls into view. The CSS then plays its entrance.
export function useSeen(ref) {
  useEffect(() => {
    const element = ref.current
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        element.dataset.seen = ''
        observer.disconnect()
      },
      { threshold: 0.4 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])
}
