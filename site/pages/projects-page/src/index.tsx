import { useRouter }                from 'next/router.js'
import { useState }                 from 'react'
import { useIntl }                  from 'react-intl'
import React                        from 'react'

import { ProjectsPage as Projects } from './ProjectsPage.js'
import { Seo }                      from './Seo.js'

const ProjectsPage = () => {
  const intl = useIntl()
  const router = useRouter()
  const category = router.query.catId
  const defaultCategory = (Array.isArray(category) ? category[0] : category) ?? ''
  const [activeCategory, setActiveCategory] = useState(defaultCategory)

  const selectCategory = (id: string) => {
    if (typeof window !== 'undefined') {
      setActiveCategory(id)
      window.history.replaceState({ catId: id }, '', `/projects?catId=${encodeURIComponent(id)}`)
    }
  }

  return (
    <>
      <Seo />
      <Projects intl={intl} activeCategory={activeCategory} selectCategory={selectCategory} />
    </>
  )
}

export default ProjectsPage
