import React       from 'react'

import * as styles from './styles.css.js'

export function Avatar({
  url,
  name,
  large = false,
}: {
  url?: string
  name: string
  large?: boolean
}) {
  return (
    <span aria-hidden className={large ? styles.large : styles.avatar}>
      {url ? (
        <picture>
          <img src={url} alt='' />
        </picture>
      ) : (
        name.slice(0, 1).toLocaleUpperCase('ru')
      )}
    </span>
  )
}
