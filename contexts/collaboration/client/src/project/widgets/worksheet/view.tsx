import type { IntlShape } from 'react-intl'

import React              from 'react'

import { Grid }           from '@serenity/ui/layout'
import { Text }           from '@serenity/ui/text'
import { typography }     from '@ui/theme/tokens'

import * as styles        from './styles.css.js'
import { answers }        from './answers.js'

export const Worksheet = ({ intl, value }: { intl: IntlShape; value?: string }) => {
  const rows = answers(value, (message) => intl.formatMessage(message))
  if (!rows.length) return null
  return (
    <Grid data-serenity-surface='' className={styles.list}>
      {rows.map(({ key, title, text }) => (
        <Grid key={key} className={styles.row}>
          <Text className={styles.title} style={typography.label.md}>
            {title}
          </Text>
          <Text className={styles.value} style={typography.body.md}>
            {text}
          </Text>
        </Grid>
      ))}
    </Grid>
  )
}
