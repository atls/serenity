import { palette } from '@serenity/theme/tokens'
import { motion }  from '@serenity/theme/tokens'

import { draw }    from './particles.js'

export function stream(canvas: HTMLCanvasElement, target: 'dark' | 'light') {
  const header = canvas.closest('header')
  const mark = header?.querySelector('[data-symbol]')
  const sky = header?.querySelector('[data-sky]')
  if (!header || !mark || !sky) return undefined

  const ctx = canvas.getContext('2d')
  if (!ctx) return undefined
  const area = header.getBoundingClientRect()
  const origin = sky.getBoundingClientRect()
  const end = mark.getBoundingClientRect()
  const word = header.querySelector<HTMLElement>('[data-name]')
  const label = word?.getBoundingClientRect()
  const ratio = Math.min(2, window.devicePixelRatio || 1)
  canvas.width = Math.ceil(area.width * ratio)
  canvas.height = Math.ceil(area.height * ratio)
  ctx.scale(ratio, ratio)
  // Clip the stream to the outside of the circular sky.
  ctx.beginPath()
  ctx.rect(0, 0, area.width, area.height)
  ctx.moveTo(origin.right - area.left, origin.top - area.top + origin.height / 2)
  ctx.arc(
    origin.left - area.left + origin.width / 2,
    origin.top - area.top + origin.height / 2,
    origin.width / 2,
    0,
    Math.PI * 2
  )
  ctx.clip('evenodd')
  const from = {
    x: origin.left + (origin.width * 32) / 98 - area.left,
    y: origin.top + (origin.height * 60) / 98 - area.top,
  }
  const to = { x: end.left + end.width / 2 - area.left, y: end.top + end.height / 2 - area.top }
  const colors = Object.values(palette.orbit[target])
  const start = performance.now()
  let frame: number
  const tick = (now: number) => {
    const elapsed = now - start
    ctx.clearRect(0, 0, area.width, area.height)
    if (elapsed >= motion.orbit.brand.delay) return
    const front = draw(ctx, elapsed / motion.orbit.duration, from, to, colors)
    if (word && label?.width) {
      const offset = (front + area.left - label.left) / label.width
      word.style.setProperty('--orbit-front', `${100 * Math.max(0, Math.min(1, offset))}%`)
    }
    frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
  return () => {
    cancelAnimationFrame(frame)
    word?.style.removeProperty('--orbit-front')
    canvas.width = 0
    canvas.height = 0
  }
}
