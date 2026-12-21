import { createVar } from '@vanilla-extract/css'
import { style }     from '@vanilla-extract/css'

import { media }     from '@serenity/theme/tokens'

export const scale = createVar()
const geometry = (value: number) => ({ vars: { [scale]: String(value) } })

export const corner = style({
  ...geometry(1.1),
  '@media': { [media.mobile]: geometry(1) },
})
export const compact = style({
  ...geometry(0.85),
})
