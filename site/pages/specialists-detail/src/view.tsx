import type { MenuProps }      from '@site/navigation-fragment'
import type { ComponentProps } from 'react'

import React                   from 'react'

import { Column }              from '@ui/layout'
import { Layout }              from '@ui/layout'
import SpecialistsDetail       from '@site/specialists-detail-fragment'

export const SpecialistsDetailPage = ({
  navigation,
  specialist = {},
}: {
  navigation: MenuProps
  specialist?: ComponentProps<typeof SpecialistsDetail>
}) => (
  <Column>
    <SpecialistsDetail {...specialist} />
    <Layout flexBasis={[40, 60, 80]} />
  </Column>
)
