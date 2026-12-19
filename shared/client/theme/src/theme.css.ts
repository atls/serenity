import { globalFontFace } from '@vanilla-extract/css'
import { assignVars }     from '@vanilla-extract/css'
import { globalStyle }    from '@vanilla-extract/css'

import { effects }        from './tokens/colors/effects.js'
import { palette }        from './tokens/colors/effects.js'
import { ice }            from './tokens/colors/index.js'
import { depth }          from './tokens/colors/index.js'
import { color }          from './tokens/colors/variables.js'
import { media }          from './tokens/media.js'
import { fontFaces }      from './tokens/typography/faces.css.js'
import { fonts }          from './tokens/typography/families.js'
import { axes }           from './tokens/typography/variables.js'
import { defaults }       from './tokens/typography/variables.js'

globalStyle(':root', { vars: { ...assignVars(axes, defaults), ...assignVars(effects, palette) } })
const light = { colorScheme: 'light', vars: assignVars(color, ice) }
const dark = { colorScheme: 'dark', vars: assignVars(color, depth) }

globalStyle(':root:not([data-theme="light"]):not([data-theme="dark"])', {
  ...light,
  '@media': { [media.dark]: dark },
})

globalStyle('[data-theme="light"]', light)
globalStyle('[data-theme="dark"]', dark)

globalStyle('[data-serenity-surface]', {
  backgroundColor: color.surface.page,
  color: color.text.primary,
})
globalStyle(':focus-visible', { outline: `2px solid ${color.border.active}`, outlineOffset: 3 })

for (const { weight: fontWeight, url } of fontFaces)
  globalFontFace(fonts.primary, {
    fontWeight,
    fontDisplay: 'swap',
    src: `url("${url.href}") format("woff2")`,
  })
globalStyle('body', {
  margin: 0,
  fontFamily: axes.family.primary,
  color: color.text.primary,
  background: color.surface.page,
})
globalStyle('*, *:before, *:after', { boxSizing: 'border-box' })
globalStyle('body :where(a,button,input)', { font: 'inherit', color: 'inherit' })
globalStyle('body :where(a)', { textDecoration: 'none' })
globalStyle('body :where(button)', { cursor: 'pointer' })
globalStyle(
  ':root[data-orbit]::view-transition-old(root),:root[data-orbit]::view-transition-new(root)',
  {
    animation: 'none',
    mixBlendMode: 'normal',
  }
)
