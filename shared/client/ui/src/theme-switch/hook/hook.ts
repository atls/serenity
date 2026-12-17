import { useState }             from 'react'
import { useEffect }            from 'react'
import { useRef }               from 'react'
import { useSyncExternalStore } from 'react'

import { step }                 from '../motion.js'
import { duration }             from '../motion.js'
import { preference }           from '../motion.js'
import { reduced }              from '../motion.js'
import { reveal }               from '../motion.js'
import { trail }                from '../particles.js'

function dark() {
  const { theme } = document.documentElement.dataset
  return theme
    ? theme === 'dark'
    : typeof window.matchMedia === 'function' && window.matchMedia(preference).matches
}
function subscribe(update: () => void) {
  const media = typeof window.matchMedia === 'function' ? window.matchMedia(preference) : undefined
  media?.addEventListener('change', update)
  window.addEventListener('serenity-theme', update)
  return () => {
    media?.removeEventListener('change', update)
    window.removeEventListener('serenity-theme', update)
  }
}
function apply(theme: 'dark' | 'light') {
  document.documentElement.dataset.theme = theme
  document.cookie = `serenity-theme=${theme}; Path=/; Max-Age=31536000; SameSite=Lax`
  window.dispatchEvent(new Event('serenity-theme'))
}
export function useThemeSwitch(initialDark: boolean) {
  const active = useSyncExternalStore(subscribe, dark, () => initialDark)
  const [preview, setPreview] = useState<boolean>()
  const canvas = useRef<HTMLCanvasElement>(null)
  const cleanup = useRef<() => void>(undefined)
  useEffect(() => () => cleanup.current?.(), [])
  function toggle(button: HTMLButtonElement) {
    if (cleanup.current) return
    const target = dark() ? 'light' : 'dark'
    const layer = canvas.current
    const symbol = document.querySelector<HTMLElement>('[data-symbol]')
    if (
      !layer ||
      !symbol ||
      typeof window.matchMedia !== 'function' ||
      window.matchMedia(reduced).matches
    ) {
      apply(target)
      return
    }
    const corner = button.hasAttribute('data-orbit-switch')
    const draw = corner ? trail(layer, button, symbol, target) : undefined
    const start = performance.now()
    const root = document.documentElement
    if (corner) root.dataset.orbit = target
    setPreview(target === 'dark')
    let frame = 0
    let changed = false
    let transition: ViewTransition | undefined
    const finish = () => {
      cancelAnimationFrame(frame)
      transition?.skipTransition()
      if (!changed) apply(target)
      setPreview(undefined)
      delete root.dataset.orbit
      layer.width = 0
      cleanup.current = undefined
    }
    cleanup.current = finish
    function tick(time: number) {
      const p = (time - start) / duration
      if (p >= 1 || window.matchMedia(reduced).matches) {
        finish()
        return
      }
      draw?.(p)
      if (!changed && p >= (corner ? reveal : step)) {
        changed = true
        if (corner && typeof document.startViewTransition === 'function') {
          transition = document.startViewTransition(() => {
            apply(target)
          })
          transition.ready
            .then(() => {
              root.animate(
                [
                  { clipPath: 'circle(0px at 100% 0%)' },
                  {
                    clipPath: `circle(${Math.hypot(window.innerWidth, window.innerHeight)}px at 100% 0%)`,
                  },
                ],
                {
                  pseudoElement: '::view-transition-new(root)',
                  duration: Math.max(0, duration - performance.now() + start),
                  easing: 'ease-in-out',
                }
              )
            })
            .catch(() => {
              apply(target)
            })
        } else apply(target)
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  }
  return { active: preview ?? active, canvas, toggle }
}
