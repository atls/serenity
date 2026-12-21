import { motion } from '@serenity/theme/tokens'

interface Point {
  x: number
  y: number
}

function smooth(value: number) {
  const t = Math.min(1, Math.max(0, value))
  return t * t * (3 - 2 * t)
}
function sample(seed: number) {
  const n = Math.sin(seed * 317.33 + 37.25) * 48972.21
  return n - Math.floor(n)
}

const { stream } = motion.orbit
const grains = Array.from({ length: stream.count }, (_, i) => ({
  offset: sample(i * 5) ** 1.55,
  seed: sample(i * 5 + 1),
  size: sample(i * 5 + 2),
  alpha: sample(i * 5 + 3),
  jitter: sample(i * 5 + 4),
}))

export function draw(
  ctx: CanvasRenderingContext2D,
  time: number,
  from: Point,
  to: Point,
  colors: Array<string>
) {
  const head = smooth((time - stream.start) / stream.travel)
  const tail = smooth((time - stream.tail) / stream.collapse)
  const span = head - tail
  const front = from.x + (to.x - from.x) * head
  if (span <= 0.001) return front
  const amplitude = Math.min(16, (from.x - to.x) * 0.045)
  const fade = Math.min(1, span * 9)
  function point(u: number, phase: number, jitter: number) {
    const factor = Math.sin(Math.PI * u) * (0.4 + 0.6 * Math.sin((Math.PI * (u - tail)) / span))
    const wave = 0.46 * Math.cos(4.5 * u - 1) + 0.65 * Math.sin(13 * u + phase - time * 7)
    return {
      x: from.x + (to.x - from.x) * u,
      y: from.y + (to.y - from.y) * u + factor * (amplitude * wave + jitter),
    }
  }
  for (let lane = 0; lane < 6; lane += 1) {
    ctx.beginPath()
    for (let i = 0; i < 78; i += 1) {
      const { x, y } = point(tail + (span * i) / 77, lane * 1.12, 0)
      ctx.lineTo(x, y)
    }
    ctx.strokeStyle = colors[lane % colors.length]
    ctx.globalAlpha = (lane === 0 ? 0.73 : 0.37) * fade
    ctx.lineWidth = lane === 0 ? 1.12 : 0.64
    ctx.stroke()
  }
  grains.forEach((grain, i) => {
    const jitter = (grain.jitter - 0.5) * 8 + Math.cos(grain.seed * 12 + time * 12) * 2
    const { x, y } = point(head - grain.offset * span, (i % 6) * 1.12, jitter)
    ctx.fillStyle = colors[i % colors.length]
    ctx.globalAlpha = (0.28 + 0.7 * grain.alpha) * fade
    ctx.beginPath()
    ctx.arc(x, y, 0.37 + grain.size * 0.81, 0, Math.PI * 2)
    ctx.fill()
  })
  return front
}
