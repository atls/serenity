import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { media }      from '@serenity/theme/tokens'
import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
export const bar = style({
  background: color.surface.navigation,
  color: color.text['on-nav'],
  minHeight: 64,
  padding: `${spacing.g12} ${spacing.g32}`,
  selectors: { 'footer&': { display: 'grid' } },
  gridTemplateColumns: '1fr auto 1fr',
  alignItems: 'center',
  gap: spacing.g12,
  ...typography.label.md,
  '@media': {
    [media.narrow]: {
      gridTemplateColumns: 'auto 1fr',
      padding: `${spacing.g16} ${spacing.g20}`,
      rowGap: spacing.g18,
    },
  },
})
export const documents = style({
  display: 'flex',
  gap: spacing.g20,
  flexWrap: 'wrap',
  '@media': {
    [media.narrow]: {
      gridRow: 2,
      gridColumn: '1/-1',
      justifyContent: 'space-between',
      gap: spacing.g8,
      ...typography.label.sm,
    },
  },
})
export const creator = style({
  gridColumn: 2,
  selectors: { 'a&': { color: color.text.primary } },
  whiteSpace: 'nowrap',
  '@media': {
    [media.narrow]: {
      gridColumn: 1,
      gridRow: 1,
      fontSize: 0,
      width: 44,
      height: 44,
      background: `url("${new URL('./assets/atlantis.svg', import.meta.url).href}") center/contain no-repeat`,
    },
  },
})
export const social = style({
  justifySelf: 'end',
  alignItems: 'center',
  display: 'flex',
  gap: spacing.g16,
  ...typography.label.sm,
})
export const icon = style({
  display: 'block',
  width: 24,
  height: 24,
  maskSize: 'contain',
  maskRepeat: 'no-repeat',
  background: color.text.primary,
})
export const link = style({ selectors: { 'a&': { color: color.text.primary } } })
