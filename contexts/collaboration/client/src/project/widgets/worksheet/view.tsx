import React               from 'react'

import { Grid }            from '@serenity/ui/layout'
import { Text }            from '@serenity/ui/text'
import { typography }      from '@serenity/theme/tokens'

import { list }            from './styles.css.js'
import { row }             from './styles.css.js'
import { title as label }  from './styles.css.js'
import { value as answer } from './styles.css.js'

export function Worksheet({
  rows,
}: {
  rows: ReadonlyArray<{ key: string; title: string; text: string }>
}) {
  if (!rows.length) return null
  return (
    <Grid className={list}>
      {rows.map(({ key, title, text }) => (
        <Grid key={key} className={row}>
          <Text className={label} style={typography.label.md}>
            {title}
          </Text>
          <Text className={answer} style={typography.body.md}>
            {text}
          </Text>
        </Grid>
      ))}
    </Grid>
  )
}
