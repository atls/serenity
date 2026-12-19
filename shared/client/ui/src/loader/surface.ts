import { wave }     from '@serenity/theme/tokens'

import { width }    from './geometry.js'
import { height }   from './geometry.js'
import { scale }    from './geometry.js'
import { fragment } from './shaders/fragment.js'
import { vertex }   from './shaders/vertex.js'
import { count }    from './shaders/vertex.js'

export interface Surface {
  draw: (phase: number) => void
  palette: (dark: boolean) => void
  dispose: () => void
}

function compile(gl: WebGL2RenderingContext, program: WebGLProgram, stage: number, source: string) {
  const shader = gl.createShader(stage)
  if (!shader) return
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  gl.attachShader(program, shader)
  gl.deleteShader(shader)
}

export function createSurface(canvas: HTMLCanvasElement): Surface | undefined {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
  })
  if (!gl) return undefined
  const program = gl.createProgram()
  compile(gl, program, gl.VERTEX_SHADER, vertex)
  compile(gl, program, gl.FRAGMENT_SHADER, fragment)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return undefined
  }
  gl.useProgram(program)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  gl.uniform2f(gl.getUniformLocation(program, 'size'), width, height)
  gl.uniform1f(gl.getUniformLocation(program, 'scale'), scale)
  const time = gl.getUniformLocation(program, 'time')
  const colors = gl.getUniformLocation(program, 'colors')
  const mode = gl.getUniformLocation(program, 'dark')
  return {
    palette(dark) {
      gl.uniform1i(mode, Number(dark))
      gl.uniformMatrix3fv(colors, false, dark ? wave.depth : wave.ice)
    },
    draw(phase) {
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform1f(time, phase)
      gl.drawArrays(gl.POINTS, 0, count)
    },
    dispose() {
      gl.useProgram(null)
      gl.deleteProgram(program)
    },
  }
}
