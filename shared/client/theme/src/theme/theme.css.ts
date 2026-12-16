import { assignVars }  from '@vanilla-extract/css'
import { globalStyle } from '@vanilla-extract/css'

import { ice }         from './config.js'
import { depth }       from './config.js'
import { color }       from './variables.js'

const light = { vars: assignVars(color, ice), colorScheme: 'light' }
const dark = { vars: assignVars(color, depth), colorScheme: 'dark' }

globalStyle(':root:not([data-theme="light"]):not([data-theme="dark"])', {
  ...light,
  '@media': { '(prefers-color-scheme: dark)': dark },
})

globalStyle('[data-theme="light"]', light)
globalStyle('[data-theme="dark"]', dark)

globalStyle('body', { backgroundColor: color.surface.page, color: color.text.primary })
globalStyle(':focus-visible', { outline: `2px solid ${color.border.active}`, outlineOffset: 3 })
