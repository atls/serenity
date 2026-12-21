import { style } from '@vanilla-extract/css'

export const wrapper = style({ position: 'relative', width: '100%', isolation: 'isolate' })

export const status = style({
  position: 'absolute',
  height: 1,
  width: 1,
  clipPath: 'inset(50%)',
  overflow: 'hidden',
})
