import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

export default defineMessages({
  footer: {
    id: `${metadata.name}.footer`,
    defaultMessage: 'footer',
  },
})
