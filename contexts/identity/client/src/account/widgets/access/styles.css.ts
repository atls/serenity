import { style } from '@vanilla-extract/css'

import { color } from '@ui/theme/tokens'

export const screen = style({
  minHeight: '100vh',
  display: 'grid',
  gridTemplateRows: 'auto 1fr',
  gap: 32,
  background: color.surface.account,
  padding: '32px clamp(20px,5vw,44px)',
  boxSizing: 'border-box',
})
export const logo = style({ justifySelf: 'center', textDecoration: 'none' })
export const content = style({
  display: 'grid',
  gap: 32,
  justifyItems: 'center',
  alignSelf: 'start',
  minWidth: 0,
})
export const fields = style({
  width: 'min(100%,400px)',
  minWidth: 0,
  display: 'grid',
  gap: 30,
  placeSelf: 'start center',
  marginBlock: '5vh',
})
export const heading = style({
  fontSize: 24,
  lineHeight: '32px',
  margin: 0,
  color: color.text.title,
})
