import { useIntl }  from 'react-intl'
import React        from 'react'

import { Settings } from './view.js'

const Fragment = () => {
  const intl = useIntl()

  return <Settings intl={intl} />
}

export default Fragment
