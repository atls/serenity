import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { spacing }     from '@serenity/theme/tokens'
import { color }       from '@serenity/theme/tokens'
import { typography }  from '@serenity/theme/tokens'
export const fields = style({ width: '100%' })
globalStyle(`.${fields} form`, { display: 'flex', flexDirection: 'column', gap: spacing.g24 })
globalStyle(`.${fields} form > :where(div,fieldset)`, {
  display: 'flex',
  flexDirection: 'column',
  gap: spacing.g24,
  margin: 0,
  padding: 0,
  border: 0,
})
export const group = style({
  display: 'flex',
  gap: spacing.g24,
  flexDirection: 'column',
  width: '100%',
})
export const notify = style({ color: color.text.error, ...typography.label.md })
export const alternate = style({
  textAlign: 'center',
  marginTop: spacing.g20,
  ...typography.label.md,
})
globalStyle(`.${fields} input`, { minWidth: 0 })
