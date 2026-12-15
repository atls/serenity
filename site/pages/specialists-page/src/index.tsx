import { useIntl }                        from 'react-intl'
import React                              from 'react'

import { useSearchFilters }               from '@site/filters-fragment'

import { Seo }                            from './Seo.js'
import { SpecialistsPage as Specialists } from './SpecialistsPage.js'

const SpecialistsPage = () => {
  const intl = useIntl()
  const filters = useSearchFilters()

  return (
    <>
      <Seo />
      <Specialists intl={intl} {...filters} />
    </>
  )
}

export default SpecialistsPage
