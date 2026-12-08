import { useRouter }                      from 'next/router.js'
import { useState }                       from 'react'
import { useIntl }                        from 'react-intl'
import React                              from 'react'

import { Seo }                            from './Seo.js'
import { SpecialistsPage as Specialists } from './SpecialistsPage.js'

const SpecialistsPage = () => {
  const intl = useIntl()
  const router = useRouter()
  const category = router.query.catId
  const defaultCategory = (Array.isArray(category) ? category[0] : category) ?? ''
  const [activeCategory, setActiveCategory] = useState(defaultCategory)

  const selectCategory = (id: string) => {
    if (typeof window !== 'undefined') {
      setActiveCategory(id)
      window.history.replaceState({ catId: id }, '', `/specialists?catId=${encodeURIComponent(id)}`)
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
