import { globalStyle } from '@vanilla-extract/css'
import { style }       from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'

const mobile = 'screen and (max-width: 760px)'
export const header = style({
  height: 56,
  padding: '0 32px',
  display: 'flex',
  alignItems: 'center',
  gap: 32,
  background: color.surface.navigation,
  '@media': { [mobile]: { padding: '0 16px', gap: 14 } },
})
globalStyle(`${header} a`, { fontWeight: 500, fontSize: 14, color: color.text['on-nav'] })
export const site = style({
  display: 'flex',
  alignItems: 'center',
  gap: 32,
  '@media': { [mobile]: { display: 'none' } },
})
export const switcher = style({
  display: 'flex',
  alignItems: 'center',
  marginLeft: 'auto',
  background: color.surface.selection,
  borderRadius: 24,
  padding: 2,
})
globalStyle(`${switcher} button`, {
  width: 40,
  height: 40,
  display: 'grid',
  placeItems: 'center',
  border: 'none',
  borderRadius: '50%',
  background: 'transparent',
  color: color.text.body,
})
globalStyle(`${switcher} [aria-pressed=true]`, {
  background: color.surface.control,
  color: color.surface['on-control'],
})
export const avatar = style({
  height: 44,
  width: 44,
  display: 'grid',
  placeItems: 'center',
  borderRadius: '50%',
  background: color.surface.avatar,
  backgroundPosition: 'center',
  backgroundSize: 'cover',
  flexShrink: 0,
})
export const member = style({
  display: 'flex',
  alignItems: 'center',
  gap: 16,
  maxWidth: 'min(30vw,240px)',
  overflow: 'hidden',
})
globalStyle(`${member} ${avatar}`, { width: 32, height: 32 })
globalStyle(`${member} span:last-child`, {
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
})
export const container = style({
  maxWidth: 1184,
  padding: '44px 32px 80px',
  margin: '0 auto',
  '@media': { [mobile]: { padding: '24px 16px 48px' } },
})
export const heading = style({
  margin: 0,
  fontSize: 32,
  lineHeight: '44px',
  fontWeight: 600,
  marginBottom: 24,
  color: color.text.title,
  '@media': { [mobile]: { fontSize: 26, marginBottom: 16 } },
})
export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0,1fr) 264px',
  gap: 24,
  alignItems: 'start',
  '@media': { [mobile]: { gridTemplateColumns: '1fr', gap: 18 } },
})
export const body = style({ minWidth: 0, overflowWrap: 'anywhere' })
export const panel = style({
  padding: 20,
  borderRadius: 6,
  border: `1px solid ${color.border.default}`,
  background: color.surface.base,
  '@media': { [mobile]: { gridRow: 1, padding: 16 } },
})
export const account = style({
  display: 'flex',
  alignItems: 'center',
  gap: 14,
  borderBottom: `1px solid ${color.border.default}`,
  paddingBottom: 16,
})
export const role = style({ color: color.text.body, fontSize: 14, marginTop: 3 })
export const menu = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 15,
  paddingTop: 16,
  '@media': { [mobile]: { flexDirection: 'row', flexWrap: 'wrap', fontSize: 14, gap: 12 } },
})
globalStyle(`${menu} [aria-current=page]`, { fontWeight: 600 })
export const signedOut = style({
  display: 'grid',
  justifyItems: 'center',
  paddingTop: '20vh',
  gap: 24,
})
