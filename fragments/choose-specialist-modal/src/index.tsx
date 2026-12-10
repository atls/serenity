import { useIntl }               from 'react-intl'
import React                     from 'react'

import { ChooseSpecialistModal } from './ChooseSpecialistModal.js'

const ChooseSpecialistModalFragment = (
  data: Omit<React.ComponentProps<typeof ChooseSpecialistModal>, 'intl'>
) => {
  const intl = useIntl()

  return <ChooseSpecialistModal intl={intl} {...data} />
}

export default ChooseSpecialistModalFragment
