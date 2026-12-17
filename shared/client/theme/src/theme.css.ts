import { globalFontFace } from '@vanilla-extract/css'
import { assignVars }     from '@vanilla-extract/css'
import { globalStyle }    from '@vanilla-extract/css'

import { ice }            from './tokens/colors/index.js'
import { depth }          from './tokens/colors/index.js'
import { color }          from './tokens/colors/variables.js'
import { fonts }          from './tokens/typography/families.js'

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

const faces = [
  [400, new URL('./fonts/Inter-Regular.woff2', import.meta.url)],
  [500, new URL('./fonts/Inter-Medium.woff2', import.meta.url)],
  [600, new URL('./fonts/Inter-SemiBold.woff2', import.meta.url)],
] as const
for (const [fontWeight, url] of faces)
  globalFontFace(fonts.primary, {
    fontWeight,
    fontDisplay: 'swap',
    src: `url("${url.href}") format("woff2")`,
  })
globalStyle('body', {
  margin: 0,
  fontFamily: `${fonts.primary}, sans-serif`,
  color: color.text.primary,
  background: color.surface.page,
})
globalStyle('*, *:before, *:after', { boxSizing: 'border-box' })
globalStyle('body :where(a,button,input)', { font: 'inherit', color: 'inherit' })
globalStyle('body :where(a)', { textDecoration: 'none' })
globalStyle('body :where(button)', { cursor: 'pointer' })
globalStyle(':root[data-theme="dark"]', { colorScheme: 'dark' })
globalStyle('::view-transition-old(root),::view-transition-new(root)', {
  animation: 'none',
  mixBlendMode: 'normal',
})
