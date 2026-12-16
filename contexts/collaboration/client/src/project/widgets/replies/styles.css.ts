import { style } from '@vanilla-extract/css'
export const form = style({
  width: '100%',
  minWidth: 0,
  display: 'grid',
  gridTemplateColumns: 'minmax(0,1fr)',
  justifyItems: 'start',
  gap: 22,
})
