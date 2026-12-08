import { useRouter }                      from 'next/router.js'
import { useState }                       from 'react'
import { useIntl }                        from 'react-intl'
import React                              from 'react'

import { Seo }                            from './Seo.js'
import { SpecialistsPage as Specialists } from './SpecialistsPage.js'

const SpecialistsPage = () => {
  const intl = useIntl()
  const router = useRouter()
  const defaultCategory = (router && router.query && router.query.catId) || ''
  const [activeCategory, setActiveCategory] = useState(defaultCategory)

  const selectCategory = (id) => {
    if (typeof window !== 'undefined') {
      setActiveCategory(id)
      window.history.replaceState({ catId: id }, '', `/specialists?catId=${[id]}`)
    }
  }

  return (
    <>
      <Seo />
      <Specialists intl={intl} activeCategory={activeCategory} selectCategory={selectCategory} />
    </>
  )
}

export default SpecialistsPage
