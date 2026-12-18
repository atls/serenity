import type { KeyboardEvent } from 'react'
import type { TouchEvent }    from 'react'

import { useEffect }          from 'react'
import { useRef }             from 'react'

const threshold = 40
export function useViewer(move: (step: number) => void, close: () => void) {
  const start = useRef<{ x: number; y: number }>(null)
  const panel = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const dialog = panel.current
    if (!dialog) return undefined
    const previous = document.activeElement
    const siblings = Array.from(document.body.children).filter(
      (node): node is HTMLElement => node instanceof HTMLElement && node !== dialog && !node.inert
    )
    siblings.forEach((node) => {
      node.inert = true
    })
    dialog.querySelector('button')?.focus()
    return () => {
      siblings.forEach((node) => {
        node.inert = false
      })
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true })
    }
  }, [])
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'Escape':
        close()
        break
      case 'ArrowLeft':
        move(-1)
        break
      case 'ArrowRight':
        move(1)
        break
      case 'Tab': {
        const controls = Array.from(
          event.currentTarget.querySelectorAll<HTMLButtonElement>('button:enabled')
        )
        const first = controls.at(0)
        const last = controls.at(-1)
        if (event.shiftKey && document.activeElement === first) last?.focus()
        else if (!event.shiftKey && document.activeElement === last) first?.focus()
        else return
        break
      }
      default:
        return
    }
    event.preventDefault()
    event.stopPropagation()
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
  return { ref: panel, onKeyDown, onTouchStart, onTouchEnd }
}
