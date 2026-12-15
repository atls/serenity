import { registerHooks } from 'node:module'
import { after }         from 'node:test'

import { endFileScope }  from '@vanilla-extract/css/fileScope'
import { setFileScope }  from '@vanilla-extract/css/fileScope'

const fonts = registerHooks({
  load(url, context, next) {
    if (url.endsWith('.ttf')) {
      return { format: 'module', source: 'export default import.meta.url', shortCircuit: true }
    }

    return next(url, context)
  },
})

setFileScope('hyperion.css.ts')
after(() => {
  endFileScope()
  fonts.deregister()
})
