import { motion } from '@serenity/theme/tokens'
import { media }  from '@serenity/theme/tokens'

const { duration, revealAt } = motion.orbit
export function transition(
  target: 'dark' | 'light',
  orbit: boolean,
  apply: () => void,
  complete: () => void
) {
  const root = document.documentElement
  const reduced = window.matchMedia(media.reducedMotion)
  let applied = false
  let finished = false
  let reveal: ViewTransition | undefined
  if (orbit) root.dataset.orbit = target
  const commit = () => {
    if (!applied) {
      applied = true
      apply()
    }
  }
  let end: number | undefined
  let capture: number | undefined
  const finish = () => {
    if (finished) return
    finished = true
    window.clearTimeout(capture)
    window.clearTimeout(end)
    reduced.removeEventListener('change', finish)
    reveal?.skipTransition()
    commit()
    if (orbit) delete root.dataset.orbit
    complete()
  }
  if (orbit && typeof document.startViewTransition === 'function') {
    // Keep the live sky and particles visible until the background starts opening.
    capture = window.setTimeout(() => {
      reveal = document.startViewTransition(commit)
      reveal.ready.catch(commit)
      reveal.finished.then(finish, finish)
    }, revealAt)
  } else {
    commit()
    end = window.setTimeout(finish, duration)
  }
  reduced.addEventListener('change', finish)
  return finish
}
