import React         from 'react'

import { Mark }      from './mark.js'
import { signature } from './styles.css.js'
import { wave }      from './styles.css.js'

const mask = new URL('./assets/wave.svg', import.meta.url)

export const Signature = () => (
  <span className={signature}>
    <Mark decorative />
    Serenity
    <span aria-hidden='true' className={wave} style={{ maskImage: `url("${mask.href}")` }} />
  </span>
)
