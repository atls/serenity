import React         from 'react'

import { Condition } from '@ui/condition'
import { motion }    from '@serenity/theme/tokens'

import { Text }      from '../../text/index.js'
import { outline }   from './styles.css.js'
import { beam }      from './styles.css.js'
import { flash }     from './styles.css.js'
import { sparks }    from './styles.css.js'
import { spark }     from './styles.css.js'

const rays = Array.from({ length: motion.strength.rays }, (_, index) => index)
export type Level = 'medium' | 'strong' | 'weak'
export function Meter({ level }: { level?: Level }) {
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
    </>
  )
}
