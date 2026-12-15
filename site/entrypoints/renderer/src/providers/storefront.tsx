import type { ComponentType } from 'react'
import type { IntlShape }     from 'react-intl'

import { useIntl }            from 'react-intl'
import React                  from 'react'

import { PageMetadata }       from '@ui/page-metadata'
import Catalog                from '@site/catalog-fragment'
import Footer                 from '@site/footer-fragment'
import Navigation             from '@site/navigation-fragment'

export function withStorefront(
  Page: ComponentType,
  metadata: (intl: IntlShape) => { title: string; description: string },
  footer = false
) {
  const Storefront = () => {
    const intl = useIntl()
    return (
      <>
        <PageMetadata {...metadata(intl)} />
        <Navigation />
        <Catalog />
        <Page />
        {footer && <Footer />}
      </>
    )
  }
  return Storefront
}
