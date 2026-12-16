import type { ReactNode } from 'react'

import { useIntl }        from 'react-intl'
import React              from 'react'

import { Layout }         from '@ui/layout'
import { Row }            from '@ui/layout'

import { Projects }       from './view.js'
import { useResults }     from './api/useResults.js'

interface Props {
  activeCategory: string
  query: string
  onSearch: (text: string) => void
  children?: ReactNode
}

export function Results({ activeCategory, query, onSearch, children }: Props) {
  const intl = useIntl()
  const data = useResults(query, activeCategory)

  return (
    <Layout justifyContent='center'>
      <Row maxWidth={1200} px={[20, 20, 40]} pt={40} boxSizing='border-box'>
        <Layout flexGrow={1}>
          <Projects intl={intl} projects={data} searchDefaultValue={query} onSearch={onSearch} />
        </Layout>
        <Layout flexBasis={[0, 24]} />
        <Layout flexBasis={[200, 216, 256]} display={['none', 'flex']} flexShrink={0}>
          {children}
        </Layout>
      </Row>
    </Layout>
  )
}
