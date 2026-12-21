import { useEffect }            from 'react'
import { useRef }               from 'react'
import { useSyncExternalStore } from 'react'

import { media }                from '@serenity/theme/tokens'
import { dark }                 from '@serenity/ui/preference'
import { subscribe }            from '@serenity/ui/preference'
import { apply }                from '@serenity/ui/preference'

import { transition }           from '../motion.js'
import { stream }               from '../stream.js'

export function useThemeSwitch(initialDark: boolean, orbit: boolean) {
  const active = useSyncExternalStore(subscribe, dark, () => initialDark)
  const pending = useRef<() => void>(undefined)
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => () => pending.current?.(), [])
  function toggle() {
    if (pending.current) return
    const target = dark() ? 'light' : 'dark'
    if (typeof window.matchMedia !== 'function' || window.matchMedia(media.reducedMotion).matches) {
      apply(target)
      return
    }
    const stop = orbit && canvas.current ? stream(canvas.current, target) : undefined
    pending.current = transition(
      target,
      orbit,
      () => {
        apply(target)
      },
      () => {
        stop?.()
        pending.current = undefined
      }
    )
  }
  return { active, toggle, canvas }
}
