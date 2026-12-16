import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { color }       from '@ui/theme/tokens'
import { fonts }       from '@ui/theme/tokens'

const mobile = 'screen and (max-width:740px)'
export const profile = style({
  color: color.text.title,
  fontFamily: `${fonts.primary},sans-serif`,
  overflowWrap: 'anywhere',
  background: color.surface.page,
})
globalStyle(`${profile} h1,${profile} h2,${profile} p,${profile} dl,${profile} dd`, { margin: 0 })
globalStyle(`${profile} h2`, {
  fontSize: 28,
  fontWeight: 400,
  lineHeight: '42px',
  '@media': { [mobile]: { fontSize: 23, lineHeight: '32px' } },
})
export const hero = style({
  background: color.surface.base,
  borderBottom: `1px solid ${color.border.default}`,
})
const bounds = style({
  boxSizing: 'border-box',
  margin: '0 auto',
  maxWidth: 1200,
  paddingInline: 40,
  '@media': { [mobile]: { paddingInline: 20 } },
})
export const intro = style([
  bounds,
  {
    display: 'flex',
    justifyContent: 'space-between',
    gap: 24,
    paddingBlock: 56,
    '@media': { [mobile]: { paddingBlock: 28, gap: 12 } },
  },
])
globalStyle(`${intro} h1`, {
  fontSize: 32,
  lineHeight: '40px',
  fontWeight: 600,
  '@media': { [mobile]: { fontSize: 25, lineHeight: '32px' } },
})
globalStyle(`${intro} p`, {
  fontSize: 24,
  lineHeight: '32px',
  fontWeight: 500,
  marginTop: 16,
  color: color.text.body,
  '@media': { [mobile]: { fontSize: 16, lineHeight: '24px' } },
})
export const content = style([
  bounds,
  { paddingBottom: 96, '@media': { [mobile]: { paddingBottom: 40 } } },
])
export const actions = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingBlock: '32px 64px',
  gap: 24,
  flexWrap: 'wrap',
  '@media': { [mobile]: { paddingBlock: 24 } },
})
globalStyle(`${actions} button`, {
  minWidth: 128,
  minHeight: 40,
  fontSize: 13,
  borderRadius: 24,
  '@media': { [mobile]: { width: '100%' } },
})
export const chat = style({
  display: 'inline-block',
  width: 20,
  height: 20,
  verticalAlign: 'middle',
  marginRight: 8,
})
export const metrics = style({
  display: 'flex',
  gap: 48,
  color: color.text.body,
  fontSize: 13,
  lineHeight: '20px',
  '@media': { [mobile]: { gap: 20 } },
})
globalStyle(`${metrics} dd`, {
  marginTop: 4,
  fontSize: 24,
  lineHeight: '32px',
  color: color.text.title,
  fontWeight: 500,
})
export const columns = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0,824px) 256px',
  gap: 40,
  alignItems: 'start',
  '@media': { [mobile]: { gridTemplateColumns: 'minmax(0,1fr)', gap: 24 } },
})
export const bio = style({ paddingBottom: 48, '@media': { [mobile]: { paddingBottom: 24 } } })
globalStyle(`${bio} p`, {
  marginTop: 16,
  fontSize: 18,
  lineHeight: '28px',
  whiteSpace: 'pre-line',
  color: color.text.body,
  maxWidth: 760,
})
export const more = style({ borderTop: `1px solid ${color.border.default}`, paddingTop: 32 })
globalStyle(`${more} h2`, { fontSize: 20, fontWeight: 500, lineHeight: '28px' })
globalStyle(`${more} ul`, {
  display: 'grid',
  gap: '16px 24px',
  listStyle: 'none',
  padding: 0,
  margin: '18px 0 0',
  gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
  color: color.text.body,
  fontSize: 15,
  lineHeight: '22px',
  '@media': { [mobile]: { gridTemplateColumns: '1fr 1fr' } },
})
export const note = style({
  borderRadius: 16,
  background: color.surface.base,
  border: `1px solid ${color.border.default}`,
  padding: '24px 16px',
  fontSize: 13,
  lineHeight: '18px',
  color: color.text.body,
  '@media': { [mobile]: { display: 'none' } },
})
globalStyle(`${note} >div`, { display: 'flex', gap: 10, alignItems: 'center' })
globalStyle(`${note} strong`, { color: color.text.title, fontSize: 15 })
globalStyle(`${note} p`, { marginTop: 20, lineHeight: '23px', fontSize: 15 })
export const portfolio = style({
  scrollMarginTop: 64,
  marginTop: 64,
  paddingTop: 32,
  borderTop: `1px solid ${color.border.default}`,
  '@media': { [mobile]: { marginTop: 16, paddingTop: 24 } },
})
export const portfolioTitle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  maxWidth: 824,
  marginBottom: 28,
})
globalStyle(`${portfolioTitle} button`, { minHeight: 40, minWidth: 103, borderRadius: 22 })
export const frame = style({ position: 'relative' })
const works = style({
  padding: '4px 0',
  margin: 0,
  listStyle: 'none',
  gap: 32,
  '@media': { [mobile]: { gap: 16 } },
})
export const rail = style([
  works,
  { display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory' },
])
globalStyle(`${rail} li`, { flex: '0 0 min(480px, 92%)', scrollSnapAlign: 'start' })
export const grid = style([
  works,
  {
    display: 'grid',
    gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
    '@media': { [mobile]: { gridTemplateColumns: 'repeat(2,minmax(0,1fr))' } },
  },
])
export const cover = style({
  display: 'grid',
  width: '100%',
  padding: 0,
  border: 0,
  background: 'transparent',
  color: color.text.body,
  font: 'inherit',
  gap: 14,
  textAlign: 'left',
  overflowWrap: 'anywhere',
  ':focus-visible': { outlineOffset: -3 },
})
globalStyle(`${rail} button, ${grid} button`, { cursor: 'pointer' })
globalStyle(`${cover} img`, {
  width: '100%',
  aspectRatio: '1',
  objectFit: 'cover',
  display: 'block',
})
export const blank = style({
  aspectRatio: '1',
  display: 'grid',
  placeItems: 'center',
  background: color.surface.avatar,
})
export const forward = style({
  width: 64,
  height: 64,
  border: 0,
  padding: 0,
  position: 'absolute',
  right: 24,
  top: '44%',
  background: 'center 25% no-repeat transparent',
  borderRadius: '50%',
  cursor: 'pointer',
  '@media': { [mobile]: { display: 'none' } },
})
export const dialog = style({
  border: 0,
  maxHeight: '100dvh',
  maxWidth: '100vw',
  width: '100vw',
  height: '100dvh',
  boxSizing: 'border-box',
  background: 'transparent',
  padding: 0,
  color: color.text.inverse,
  touchAction: 'pan-y',
})
globalStyle(`${dialog}::backdrop`, {
  background: `color-mix(in srgb,${color.surface.mask} 80%,transparent)`,
})
globalStyle(`${dialog} button`, {
  position: 'absolute',
  padding: 0,
  border: 0,
  backgroundColor: 'transparent',
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  width: 44,
  height: 44,
  cursor: 'pointer',
})
export const close = style({ right: 24, top: 16 })
const arrow = style({ top: '45%', '@media': { [mobile]: { top: 'auto', bottom: 16 } } })
export const previous = style([arrow, { left: 12, transform: 'scaleX(-1)' }])
export const next = style([arrow, { right: 12 }])
export const figure = style({
  height: '100%',
  margin: 0,
  display: 'grid',
  placeContent: 'center',
  gap: 16,
  textAlign: 'center',
})
globalStyle(`${figure} figcaption`, {
  justifySelf: 'center',
  padding: '6px 12px',
  maxWidth: '80vw',
  borderRadius: 6,
  color: color.text.title,
  background: color.surface.base,
})
globalStyle(`${figure} img`, {
  display: 'block',
  maxHeight: '75dvh',
  maxWidth: 'min(980px,80vw)',
  objectFit: 'contain',
  marginInline: 'auto',
  '@media': { [mobile]: { maxWidth: '100vw', maxHeight: '62dvh' } },
})
