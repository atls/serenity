import type { NavigationLinks } from '@site/navigation-fragment'
import type { ComponentProps }  from 'react'

import React                    from 'react'

import { Column }               from '@ui/layout'
import { Layout }               from '@ui/layout'
import Catalog                  from '@site/catalog-fragment'
import Footer                   from '@site/footer-fragment'
import Navigation               from '@site/navigation-fragment'
import SpecialistsDetail        from '@site/specialists-detail-fragment'

export const SpecialistsDetailPage = ({
  navigation,
  specialist = {},
}: {
  navigation: NavigationLinks
  specialist?: ComponentProps<typeof SpecialistsDetail>
}) => (
  <>
    <Navigation links={navigation} />
    <Catalog />
    <Column>
      <SpecialistsDetail {...specialist} />
      <Layout flexBasis={[40, 60, 80]} />
    </Column>
    <Footer />
  </>
)
