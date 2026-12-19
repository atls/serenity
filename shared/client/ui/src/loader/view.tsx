import React         from 'react'

import { width }     from './geometry.js'
import { height }    from './geometry.js'
import { scale }     from './geometry.js'
import { useLoader } from './hook/hook.js'
import { surface }   from './styles.css.js'

export function Loader() {
  const ref = useLoader()
  return (
    <canvas
      ref={ref}
      aria-hidden
      className={surface}
      width={width * scale}
      height={height * scale}
    />
  )
}
