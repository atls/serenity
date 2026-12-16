import { style }      from '@vanilla-extract/css'

import { color }      from '@ui/theme/tokens'
import { typography } from '@ui/theme/tokens'

export const fields = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: 20,
  alignItems: 'start',
})

export const heading = style({ ...typography.heading.md, color: color.text.title })
export const notice = style({
  ...typography.body.md,
  color: color.text.body,
  margin: 0,
  selectors: { "&[role='alert']": { color: color.text.error } },
})
export const back = style({ justifySelf: 'start', minHeight: 40 })
