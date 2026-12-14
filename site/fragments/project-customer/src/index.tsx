import { useIntl }         from 'react-intl'
import React               from 'react'

import { ProjectCustomer } from './ProjectCustomer.js'

const ProjectCustomerFragment = (
  data: Omit<React.ComponentProps<typeof ProjectCustomer>, 'intl'>
) => {
  const intl = useIntl()

  return <ProjectCustomer intl={intl} {...data} />
}

export default ProjectCustomerFragment
