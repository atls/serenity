import React               from 'react'

import { Link }            from '@serenity/ui/link'
import { Text }            from '@serenity/ui/text'
import { Condition }       from '@ui/condition'

import { orbit }           from './orbit.css.js'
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
    <Link href={href} aria-label={name} action='icon'>
      <Text data-signature='' className={compact ? icon : signature}>
        <Text
          data-symbol=''
          aria-hidden
          className={mark}
          style={logo ? { backgroundImage: `url("${logo}")` } : undefined}
        >
          <Condition match={!compact}>
            <Text className={orbit} />
          </Condition>
        </Text>
        <Condition match={!compact}>
          <Text data-name={name} className={word}>
            {name}
            <Condition match={name === 'Serenity'}>
              <Text aria-hidden className={wave} />
            </Condition>
          </Text>
        </Condition>
      </Text>
    </Link>
  )
}
