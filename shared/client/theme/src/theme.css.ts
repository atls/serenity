import { assignVars }  from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { ice }         from './tokens/colors/index.js'
import { depth }       from './tokens/colors/index.js'
import { color }       from './tokens/colors/variables.js'

const light = { vars: assignVars(color, ice) }
const dark = { vars: assignVars(color, depth) }

globalStyle(':root:not([data-theme="light"]):not([data-theme="dark"])', {
  ...light,
  '@media': { '(prefers-color-scheme: dark)': dark },
})

globalStyle('[data-theme="light"]', light)
globalStyle('[data-theme="dark"]', dark)

globalStyle('[data-serenity-surface]', {
  backgroundColor: color.surface.page,
  color: color.text.primary,
})
globalStyle(':focus-visible', { outline: `2px solid ${color.border.active}`, outlineOffset: 3 })
