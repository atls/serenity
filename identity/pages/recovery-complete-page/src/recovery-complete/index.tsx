import { useIntl }          from 'react-intl'
import React                from 'react'

import { RecoveryComplete } from './RecoveryComplete.js'

const Page = (props: Omit<React.ComponentProps<typeof RecoveryComplete>, 'intl'>) => {
  const intl = useIntl()

  return <RecoveryComplete intl={intl} {...props} />
}

export default Page
