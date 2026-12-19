import { motion } from '@serenity/theme/tokens'
import { media }  from '@serenity/theme/tokens'

const { duration, revealAt, switchAt } = motion.orbit
export function transition(
  target: 'dark' | 'light',
  orbit: boolean,
  apply: () => void,
  complete: () => void
) {
  const root = document.documentElement
  const reduced = window.matchMedia(media.reducedMotion)
  let end: number
  let applied = false
  let reveal: ViewTransition | undefined
  if (orbit) root.dataset.orbit = target
  const commit = () => {
    if (!applied) {
      applied = true
      apply()
    }
  }
  const change = window.setTimeout(
    () => {
      if (orbit && typeof document.startViewTransition === 'function') {
        reveal = document.startViewTransition(commit)
        reveal.ready.catch(commit)
      } else commit()
    },
    orbit ? revealAt : switchAt
  )
  const finish = () => {
    window.clearTimeout(change)
    window.clearTimeout(end)
    reduced.removeEventListener('change', finish)
    reveal?.skipTransition()
    commit()
    if (orbit) delete root.dataset.orbit
    complete()
  }
  end = window.setTimeout(finish, duration)
  reduced.addEventListener('change', finish)
  return finish
}
