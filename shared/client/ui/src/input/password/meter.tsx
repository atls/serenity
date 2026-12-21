import React         from 'react'

import { Text }      from '@serenity/ui/text'
import { Condition } from '@ui/condition'
import { motion }    from '@serenity/theme/tokens'

import { beam }      from './effects.css.js'
import { flash }     from './effects.css.js'
import { sparks }    from './effects.css.js'
import { spark }     from './effects.css.js'
import { outline }   from './strength.css.js'

const rays = Array.from({ length: motion.strength.rays }, (_, index) => index)
export type Level = 'medium' | 'strong' | 'weak'
export function Meter({ level }: { level?: Level }) {
  if (!level) return null
  return (
    <>
      <Text className={outline[level]} aria-hidden data-level={level}>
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
