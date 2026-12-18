'use client'

import type { ComponentProps }                        from 'react'

import React                                          from 'react'

import { SpecialistsDetailPage as SpecialistsDetail } from './view.js'
import { useData }                                    from './hook/hook.js'

const SpecialistsDetailPage = ({
  id,
  navigation,
}: Pick<ComponentProps<typeof SpecialistsDetail>, 'navigation'> & { id: string }) => {
  const specialist = useData(id)

  return <SpecialistsDetail navigation={navigation} specialist={specialist} />
}

export default SpecialistsDetailPage
