import { style }      from '@vanilla-extract/css'

import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'

const narrow = '(max-width:760px)'
export const columns = style({
  width: 'min(1120px,100% - 48px)',
  margin: '48px auto',
  display: 'grid',
  gridTemplateColumns: 'minmax(0,1fr) 256px',
  gap: 24,
  alignItems: 'start',
  color: color.text.body,
  overflowWrap: 'anywhere',
  ...typography.body.md,
  '@media': {
    [narrow]: { gridTemplateColumns: 'minmax(0,1fr)', width: 'calc(100% - 32px)', marginBlock: 24 },
  },
})
export const title = style({
  ...typography.heading.lg,
  color: color.text.title,
  '@media': { [narrow]: { ...typography.display.sm } },
})
export const heading = style({ ...typography.heading.md, color: color.text.primary })
export const panel = style({
  padding: 24,
  flexDirection: 'column',
  borderRadius: radii.card,
  background: color.surface.base,
  minWidth: 0,
  '@media': { [narrow]: { padding: 16 } },
})
export const caption = style({ color: color.text.secondary, ...typography.label.md })
export const identity = style({ display: 'flex', gap: 16, alignItems: 'center', minWidth: 0 })
export const action = style({
  selectors: {
    'a&,button&': {
      minHeight: 44,
      borderRadius: radii.field,
      paddingInline: 24,
      justifyContent: 'center',
      background: color.surface.control,
      color: color.surface['on-control'],
      ...typography.label.lg,
    },
  },
})
