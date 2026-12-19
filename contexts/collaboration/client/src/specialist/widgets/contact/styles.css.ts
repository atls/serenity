import { style }       from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { color }       from '@serenity/theme/tokens'
import { radii }       from '@serenity/theme/tokens'
export const trigger = style({
  selectors: {
    'a&,button&': {
      width: 44,
      height: 44,
      flexShrink: 0,
      alignItems: 'center',
      display: 'inline-flex',
      justifyContent: 'center',
      padding: 0,
      borderRadius: radii.circle,
      background: color.surface.selection,
      color: color.text.action,
    },
    'a&:hover,button&:hover': { background: color.surface.base },
  },
})
export const icon = style({ width: 20, height: 20 })
globalStyle(`.${icon} path`, { fill: 'currentColor' })
