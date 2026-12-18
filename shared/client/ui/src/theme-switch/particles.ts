import { effects }  from '@serenity/theme/tokens'
import { palette }  from '@serenity/theme/tokens'

import { clamp }    from './motion.js'
import { progress } from './motion.js'

function seed(index: number) {
  const value = Math.sin(index * 317.33 + 37.25) * 48972.21
  return value - Math.floor(value)
}
const grains = Array.from({ length: 245 }, (_, i) => ({
  offset: seed(i * 5) ** 1.55,
  phase: seed(i * 5 + 1),
  size: seed(i * 5 + 2),
  alpha: seed(i * 5 + 3),
  jitter: seed(i * 5 + 4),
}))

export function trail(
  canvas: HTMLCanvasElement,
  control: HTMLElement,
  logo: HTMLElement,
  target: 'dark' | 'light'
) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return undefined
  const box = control.getBoundingClientRect()
  const symbol = logo.getBoundingClientRect()
  const scale = Math.min(2, window.devicePixelRatio || 1)
  canvas.width = Math.ceil(window.innerWidth * scale)
  canvas.height = Math.ceil(canvas.clientHeight * scale)
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  const source = { x: box.right - box.width * 0.37, y: box.top + box.height * 0.4 }
  const end = { x: symbol.left + symbol.width * 0.5, y: symbol.top + symbol.height * 0.54 }
  const amp = Math.min(16, (source.x - end.x) * 0.045)
  // Canvas needs resolved colors, not CSS var() references. Read the palette once per transition.
  const styles = getComputedStyle(canvas)
  const sourceColors = effects.orbit[target]
  const resolve = (key: keyof typeof sourceColors) => {
    const property = sourceColors[key].slice(4, -1)
    return styles.getPropertyValue(property).trim() || palette.orbit[target][key]
  }
  const colors = [resolve('start'), resolve('middle'), resolve('flash'), resolve('end')]
  return (p: number) => {
    const { head, tail, flash } = progress(p)
    const span = head - tail
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    if (span < 0.001) return
    const point = (u: number, phase: number, jitter: number) => {
      const factor = Math.sin(Math.PI * u) * (0.4 + 0.6 * Math.sin((Math.PI * (u - tail)) / span))
      const y =
        amp * 0.46 * Math.cos(4.5 * u - 1) + amp * 0.65 * Math.sin(13 * u + phase - p * 7) + jitter
      return {
        x: source.x + (end.x - source.x) * u,
        y: source.y + (end.y - source.y) * u + factor * y,
      }
    }
    ctx.save()
    ctx.globalCompositeOperation = target === 'dark' ? 'source-over' : 'lighter'
    for (let k = 0; k < 6; k += 1) {
      ctx.beginPath()
      for (let i = 0; i < 78; i += 1) {
        const { x, y } = point(tail + (span * i) / 77, k * 1.12, 0)
        ctx.lineTo(x, y)
      }
      ctx.strokeStyle = colors[k % colors.length]
      ctx.globalAlpha = (k === 0 ? 0.73 : 0.37) * clamp(span * 9)
      ctx.lineWidth = k === 0 ? 1.12 : 0.64
      ctx.stroke()
    }
    grains.forEach((g, i) => {
      const { x, y } = point(
        head - g.offset * span,
        (i % 6) * 1.12,
        (g.jitter - 0.5) * 8 + Math.cos(g.phase * 12 + p * 12) * 2
      )
      ctx.fillStyle = colors[i % colors.length]
      ctx.globalAlpha = (0.28 + 0.7 * g.alpha) * clamp(span * 9)
      ctx.beginPath()
      ctx.arc(x, y, 0.37 + g.size * 0.81, 0, Math.PI * 2)
      ctx.fill()
    })
    ctx.restore()
    if (flash > 0) {
      const { x, y } = point(head, 0, 0)
      const light = ctx.createRadialGradient(x, y, 0, x, y, 23)
      light.addColorStop(0, colors[2])
      light.addColorStop(1, 'transparent')
      ctx.globalAlpha = flash
      ctx.fillStyle = light
      ctx.fillRect(x - 23, y - 23, 46, 46)
      ctx.globalAlpha = 1
    }
  }
}
