import { style }      from '@vanilla-extract/css'

import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
const mobile = '(max-width: 760px)'
export const bar = style({
  background: color.surface.navigation,
  color: color.text['on-nav'],
  minHeight: 64,
  padding: '12px 32px',
  selectors: { 'footer&': { display: 'grid' } },
  gridTemplateColumns: '1fr auto 1fr',
  alignItems: 'center',
  gap: 12,
  ...typography.label.md,
  '@media': { [mobile]: { gridTemplateColumns: 'auto 1fr', padding: '16px 20px', rowGap: 18 } },
})
export const documents = style({
  display: 'flex',
  gap: 20,
  flexWrap: 'wrap',
  '@media': {
    [mobile]: {
      gridRow: 2,
      gridColumn: '1/-1',
      justifyContent: 'space-between',
      gap: 8,
      ...typography.label.sm,
    },
  },
})
export const creator = style({
  gridColumn: 2,
  selectors: { 'a&': { color: color.text.primary } },
  whiteSpace: 'nowrap',
  '@media': {
    [mobile]: {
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
  gap: 16,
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
