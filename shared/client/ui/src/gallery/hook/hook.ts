import type { TouchEvent }    from 'react'
import type { KeyboardEvent } from 'react'

import { useRef }             from 'react'
const threshold = 40
export function useViewer(move: (step: number) => void) {
  const start = useRef<{ x: number; y: number }>(null)
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    move(event.key === 'ArrowLeft' ? -1 : 1)
  }
  const onTouchStart = (event: TouchEvent) => {
    const touch = event.touches[0]
    start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
  }
  const onTouchEnd = (event: TouchEvent) => {
    const origin = start.current
    start.current = null
    const touch = event.changedTouches[0]
    if (!origin || !event.changedTouches.length) return
    const dx = touch.clientX - origin.x
    if (Math.abs(dx) >= threshold && Math.abs(dx) > Math.abs(touch.clientY - origin.y))
      move(dx < 0 ? 1 : -1)
  }
  return { onKeyDown, onTouchStart, onTouchEnd }
}
