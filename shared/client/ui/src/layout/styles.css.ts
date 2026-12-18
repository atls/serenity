import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { media }      from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'

export const columns = style({
  width: `min(1120px,100% - ${spacing.g48})`,
  margin: `${spacing.g48} auto`,
  display: 'grid',
  gridTemplateColumns: 'minmax(0,1fr) 256px',
  gap: spacing.g24,
  alignItems: 'start',
  color: color.text.body,
  overflowWrap: 'anywhere',
  ...typography.body.md,
  '@media': {
    [media.narrow]: {
      gridTemplateColumns: 'minmax(0,1fr)',
      width: `calc(100% - ${spacing.g32})`,
      marginBlock: spacing.g24,
    },
  },
})
export const title = style({
  ...typography.heading.lg,
  color: color.text.title,
  '@media': { [media.narrow]: { ...typography.display.sm } },
})
export const heading = style({ ...typography.heading.md, color: color.text.primary })
export const panel = style({
  padding: spacing.g24,
  flexDirection: 'column',
  borderRadius: radii.card,
  background: color.surface.base,
  minWidth: 0,
  '@media': { [media.narrow]: { padding: spacing.g16 } },
})
export const caption = style({ color: color.text.secondary, ...typography.label.md })
export const identity = style({
  display: 'flex',
  gap: spacing.g16,
  alignItems: 'center',
  minWidth: 0,
})
export const action = style({
  selectors: {
    'a&,button&': {
      minHeight: 44,
      borderRadius: radii.field,
      paddingInline: spacing.g24,
      justifyContent: 'center',
      background: color.surface.control,
      color: color.surface['on-control'],
      ...typography.label.lg,
    },
  },
})
