import React      from 'react'

import { mark }   from './styles.css.js'
import { symbol } from './styles.css.js'

const image = new URL('./assets/mark.svg', import.meta.url)

export const Mark = ({ decorative = false }: { decorative?: boolean }) => (
  <span
    role={decorative ? undefined : 'img'}
    aria-label={decorative ? undefined : 'Serenity'}
    aria-hidden={decorative || undefined}
    className={decorative ? symbol : mark}
    style={{ backgroundImage: `url("${image.href}")` }}
  />
)
