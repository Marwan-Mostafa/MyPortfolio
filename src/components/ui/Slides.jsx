import { useRef } from 'react'

// Stacks every page in the same grid cell, so the area keeps the height of the tallest one
// and the controls below it stay still. Hidden pages cannot be focused or read.
export default function Slides({ pages, page, onChange }) {
  const start = useRef(null)

  const onTouchStart = (event) => {
    const [touch] = event.touches
    // A second finger means a pinch, not a swipe.
    start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
  }

  const onTouchEnd = (event) => {
    if (!start.current) return
    const [touch] = event.changedTouches
    const x = touch.clientX - start.current.x
    const y = touch.clientY - start.current.y
    start.current = null
    // Only a clearly sideways movement turns the page, so scrolling is not affected.
    if (Math.abs(x) < 50 || Math.abs(x) < Math.abs(y) * 1.5) return
    // In right-to-left layouts the next page is on the other side.
    const forward = (x < 0) !== (document.documentElement.dir === 'rtl')
    onChange((page + (forward ? 1 : -1) + pages.length) % pages.length)
  }

  return (
    <div className="grid" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      {pages.map((content, index) => (
        <div
          key={index}
          inert={index !== page}
          className={`col-start-1 row-start-1 min-w-0 ${index === page ? 'motion-safe:animate-slide-in' : 'invisible'}`}
        >
          {content}
        </div>
      ))}
    </div>
  )
}
