import React               from 'react'

import { Link }            from '@serenity/ui/routing'
import { Condition }       from '@ui/condition'

import { compact as icon } from './styles.css.js'
import { signature }       from './styles.css.js'
import { mark }            from './styles.css.js'
import { word }            from './styles.css.js'
import { wave }            from './styles.css.js'

export function Brand({
  name,
  href,
  compact = false,
  logo,
}: {
  name: string
  href: string
  compact?: boolean
  logo?: string
}) {
  return (
    <Link href={href} aria-label={name}>
      <span data-signature='' className={compact ? icon : signature}>
        <span
          data-symbol=''
          aria-hidden
          className={mark}
          style={logo ? { backgroundImage: `url("${logo}")` } : undefined}
        />
        <Condition match={!compact}>
          <span data-name={name} className={word}>
            {name}
            <Condition match={name === 'Serenity'}>
              <span aria-hidden className={wave} />
            </Condition>
          </span>
        </Condition>
      </span>
    </Link>
  )
}
