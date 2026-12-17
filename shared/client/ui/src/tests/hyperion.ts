import { after }        from 'node:test'

import { endFileScope } from '@vanilla-extract/css/fileScope'
import { setFileScope } from '@vanilla-extract/css/fileScope'

setFileScope('hyperion.css.ts')
after(() => {
  endFileScope()
})
