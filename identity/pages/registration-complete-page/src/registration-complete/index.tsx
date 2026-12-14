import { useIntl }              from 'react-intl'
import React                    from 'react'

import { RegistrationComplete } from './RegistrationComplete.js'

const Page = (props: Omit<React.ComponentProps<typeof RegistrationComplete>, 'intl'>) => {
  const intl = useIntl()

  return <RegistrationComplete intl={intl} {...props} />
}

export default Page
