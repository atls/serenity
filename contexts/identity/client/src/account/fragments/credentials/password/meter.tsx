import { useIntl }   from 'react-intl'
import React         from 'react'

import { Text }      from '@serenity/ui/text'
import { Condition } from '@ui/condition'
import { motion }    from '@serenity/theme/tokens'

import { messages }  from '../locales/messages.js'
import { strength }  from './strength.js'
import { outline }   from './styles.css.js'
import { beam }      from './styles.css.js'
import { flash }     from './styles.css.js'
import { sparks }    from './styles.css.js'
import { spark }     from './styles.css.js'
import { status }    from './styles.css.js'

const rays = Array.from({ length: motion.strength.rays }, (_, index) => index)
export function Meter({ value }: { value: string }) {
  const intl = useIntl()
  const level = strength(value)
  if (!level) return null
  return (
    <>
      <Text className={outline} aria-hidden data-level={level}>
        <Condition match={level === 'strong'}>
          <Text className={beam} />
        </Condition>
      </Text>
      <Condition match={level === 'strong'}>
        <Text className={flash} aria-hidden />
        <Text className={sparks} aria-hidden>
          {rays.map((ray) => (
            <Text key={ray} className={spark} />
          ))}
        </Text>
      </Condition>
      <Text role='status' className={status}>
        {intl.formatMessage(messages[level])}
      </Text>
    </>
  )
}
