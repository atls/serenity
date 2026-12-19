import { useEffect }            from 'react'
import { useRef }               from 'react'
import { useState }             from 'react'
import { useSyncExternalStore } from 'react'

import { media }                from '@serenity/theme/tokens'
import { dark }                 from '@serenity/ui/preference'
import { subscribe }            from '@serenity/ui/preference'
import { apply }                from '@serenity/ui/preference'

import { transition }           from '../motion.js'

export function useThemeSwitch(initialDark: boolean, orbit: boolean) {
  const active = useSyncExternalStore(subscribe, dark, () => initialDark)
  const [preview, setPreview] = useState<boolean>()
  const pending = useRef<() => void>(undefined)
  useEffect(() => () => pending.current?.(), [])
  function toggle() {
    if (pending.current) return
    const target = dark() ? 'light' : 'dark'
    if (typeof window.matchMedia !== 'function' || window.matchMedia(media.reducedMotion).matches) {
      apply(target)
      return
    }
    setPreview(target === 'dark')
    pending.current = transition(
      target,
      orbit,
      () => {
        apply(target)
      },
      () => {
        pending.current = undefined
        setPreview(undefined)
      }
    )
  }
  return { active: preview ?? active, toggle }
}
