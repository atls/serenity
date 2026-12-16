import { useIntl }  from 'react-intl'
import React        from 'react'

import { Settings } from './view.js'

const SettingsFragment = () => {
  const intl = useIntl()

  return <Settings intl={intl} />
}

export default SettingsFragment
