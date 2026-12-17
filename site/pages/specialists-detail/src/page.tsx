import type { ComponentProps }                        from 'react'

import { useRouter }                                  from 'next/router.js'
import React                                          from 'react'

import { Metadata }                                   from './metadata.js'
import { SpecialistsDetailPage as SpecialistsDetail } from './view.js'
import { useData }                                    from './hook/hook.js'

const SpecialistsDetailPage = ({
  navigation,
}: Pick<ComponentProps<typeof SpecialistsDetail>, 'navigation'>) => {
  const router = useRouter()
  const param = router.query.id
  const id = (Array.isArray(param) ? param[0] : param) ?? null
  const specialist = useData(id)

  return (
    <>
      <Metadata
        label={[
          specialist.profile?.personalInformation?.firstName,
          specialist.profile?.personalInformation?.lastName,
        ]
          .filter(Boolean)
          .join(' ')}
      />
      <SpecialistsDetail navigation={navigation} specialist={specialist} />
    </>
  )
}

export default SpecialistsDetailPage
