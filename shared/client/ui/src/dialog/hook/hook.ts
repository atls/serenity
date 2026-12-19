import type { KeyboardEvent } from 'react'

import { useEffect }          from 'react'
import { useRef }             from 'react'

export function useDialog(close: () => void) {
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
    dialog.querySelector<HTMLElement>('button:enabled,input:enabled')?.focus()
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
      case 'Tab': {
        const controls = Array.from(
          event.currentTarget.querySelectorAll<HTMLElement>(
            'button:enabled,input:enabled,textarea:enabled,a[href]'
          )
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
  return { ref: panel, onKeyDown }
}
