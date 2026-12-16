import { useRouter }                                  from 'next/router.js'
import React                                          from 'react'

import { Seo }                                        from './Seo.js'
import { SpecialistsDetailPage as SpecialistsDetail } from './SpecialistsDetailPage.js'
import { useData }                                    from './hook/hook.js'

const SpecialistsDetailPage = () => {
  const router = useRouter()
  const param = router.query.id
  const id = (Array.isArray(param) ? param[0] : param) ?? null
  const specialist = useData(id)

  return (
    <>
      <Seo />
      <SpecialistsDetail specialist={specialist} />
    </>
  )
}

export default SpecialistsDetailPage
