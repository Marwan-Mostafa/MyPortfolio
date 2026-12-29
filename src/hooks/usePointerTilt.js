import { useCallback, useRef } from 'react'

// Tells an element where the pointer is, through CSS variables: --x and --y (-1 to 1, from the
// middle) and --at (the exact place). React does not render again while the pointer moves.
export function usePointerTilt() {
  const ref = useRef(null)

  const follow = useCallback((event) => {
    const box = ref.current.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width
    const y = (event.clientY - box.top) / box.height
    const { style } = ref.current
    style.setProperty('--x', (x * 2 - 1).toFixed(3))
    style.setProperty('--y', (y * 2 - 1).toFixed(3))
    style.setProperty('--at', `${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%`)
  }, [])

  // Keeps --at, so an effect closes where the pointer left.
  const rest = useCallback(() => {
    ref.current?.style.setProperty('--x', 0)
    ref.current?.style.setProperty('--y', 0)
  }, [])

  const onPointerMove = useCallback((event) => event.pointerType === 'mouse' && follow(event), [follow])
  const onPointerLeave = useCallback((event) => event.pointerType === 'mouse' && rest(), [rest])

  return { ref, follow, rest, handlers: { onPointerMove, onPointerLeave } }
}
