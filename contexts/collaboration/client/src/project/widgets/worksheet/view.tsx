import type { IntlShape } from 'react-intl'

import React              from 'react'

import { Grid }           from '@serenity/ui/layout'
import { Text }           from '@serenity/ui/text'

import * as styles        from './styles.css.js'
import { answers }        from './answers.js'

export const Worksheet = ({ intl, value }: { intl: IntlShape; value?: string }) => {
  const rows = answers(value, (message) => intl.formatMessage(message))
  if (!rows.length) return null
  return (
    <Grid className={styles.list}>
      {rows.map(({ key, title, text }) => (
        <Grid key={key} className={styles.row}>
          <Text className={styles.title}>{title}</Text>
          <Text className={styles.value}>{text}</Text>
        </Grid>
      ))}
    </Grid>
  )
}
