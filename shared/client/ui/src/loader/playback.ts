import type { Surface } from './surface.js'

import { motion }       from '@serenity/theme/tokens'
import { dark }         from '@serenity/ui/preference'
import { subscribe }    from '@serenity/ui/preference'

const loadSurface = async () => import('./surface.js')
export function observe(canvas: HTMLCanvasElement, reduced: MediaQueryList, load = loadSurface) {
  let surface: Surface | undefined
  let frame: number | undefined
  let pending = false
  let visible = typeof IntersectionObserver === 'undefined'
  let disposed = false
  let lost = false
  let elapsed = 0
  let previous: number | undefined
  const active = () => !disposed && visible && !document.hidden && !reduced.matches && !lost
  const draw = (time: number) => {
    frame = undefined
    if (!active() || !surface) return
    if (previous !== undefined) elapsed = (elapsed + time - previous) % motion.wave.duration
    previous = time
    surface.draw(elapsed / motion.wave.duration)
    frame = requestAnimationFrame(draw)
  }
  const stop = () => {
    if (frame !== undefined) cancelAnimationFrame(frame)
    previous = undefined
    frame = undefined
  }
  const sync = () => {
    if (!active()) {
      stop()
      return
    }
    if (surface) {
      if (frame === undefined) frame = requestAnimationFrame(draw)
      return
    }
    if (pending) return
    pending = true
    load()
      .then(({ createSurface }) => {
        pending = false
        if (!active()) return
        surface = createSurface(canvas)
        if (!surface) return
        surface.palette(dark())
        canvas.dataset.ready = ''
        frame = requestAnimationFrame(draw)
      })
      .catch(() => {
        pending = false
      })
  }
  const onLoss = (event: Event) => {
    event.preventDefault()
    lost = true
    stop()
    surface = undefined
    delete canvas.dataset.ready
  }
  const restore = () => {
    lost = false
    sync()
  }
  const unsubscribe = subscribe(() => {
    if (surface) surface.palette(dark())
  })
  canvas.addEventListener('webglcontextlost', onLoss)
  canvas.addEventListener('webglcontextrestored', restore)
  document.addEventListener('visibilitychange', sync)
  reduced.addEventListener('change', sync)
  const observer =
    typeof IntersectionObserver === 'undefined'
      ? undefined
      : new IntersectionObserver((entries) => {
          visible = entries.some((entry) => entry.isIntersecting)
          sync()
        })
  observer?.observe(canvas.parentElement ?? canvas)
  sync()
  return () => {
    disposed = true
    stop()
    observer?.disconnect()
    unsubscribe()
    canvas.removeEventListener('webglcontextlost', onLoss)
    canvas.removeEventListener('webglcontextrestored', restore)
    document.removeEventListener('visibilitychange', sync)
    reduced.removeEventListener('change', sync)
    surface?.dispose()
    delete canvas.dataset.ready
  }
}
