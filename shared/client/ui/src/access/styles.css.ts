import { style }      from '@vanilla-extract/css'

import { color }      from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'
import { radii }      from '@serenity/theme/tokens'
const mobile = '(max-width:640px)'
export const frame = style({
  minHeight: '100dvh',
  display: 'flex',
  flexDirection: 'column',
  background: color.surface.account,
})
export const mast = style({
  position: 'relative',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: 126,
  background: 'radial-gradient(ellipse at 10% -30%,rgba(120,159,255,.18),transparent 65%)',
  '@media': { [mobile]: { minHeight: 88 } },
})
export const content = style({
  display: 'grid',
  flexGrow: 1,
  alignItems: 'center',
  justifyItems: 'center',
  justifyContent: 'center',
  padding: '24px',
  width: '100%',
})
export const card = style({
  background: color.surface.base,
  width: '100%',
  maxWidth: 464,
  borderRadius: radii.card,
  border: `1px solid ${color.border.default}`,
  padding: '28px 31px',
  color: color.text.title,
  ...typography.body.md,
  '@media': { [mobile]: { background: 'transparent', padding: 0, border: 0, maxWidth: 420 } },
})
export const heading = style({
  display: 'block',
  margin: '0 0 32px',
  ...typography.display.md,
  '@media': { [mobile]: { textAlign: 'center', marginBottom: 24, ...typography.display.sm } },
})
export const badge = style({
  display: 'none',
  '@media': {
    [mobile]: {
      display: 'block',
      margin: '0 auto 12px',
      width: 60,
      height: 60,
      background: `url("${new URL('./assets/login.svg', import.meta.url).href}") center/contain no-repeat`,
    },
  },
})
