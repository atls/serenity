import { useEffect } from 'react'
import { useRef }    from 'react'

import { media }     from '@serenity/theme/tokens'

import { observe }   from '../playback.js'

export function useLoader() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (
      !canvas ||
      typeof window.matchMedia !== 'function' ||
      typeof window.WebGL2RenderingContext === 'undefined'
    )
      return undefined
    return observe(canvas, window.matchMedia(media.reducedMotion))
  }, [])
  return ref
}
