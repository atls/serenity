import type { ReactNode } from 'react'

import { useIntl }        from 'react-intl'
import React              from 'react'

import { Layout }         from '@ui/layout'
import { Row }            from '@ui/layout'
import { useChat }        from '@ui/chat'

import { Specialists }    from './view.js'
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
  const { openChat } = useChat('chat')

  return (
    <Layout justifyContent='center'>
      <Row maxWidth={1200} px={[20, 20, 40]} pt={40} boxSizing='border-box'>
        <Layout flexGrow={1} overflow='hidden'>
          <Specialists
            intl={intl}
            specialists={data}
            searchDefaultValue={query}
            onSearch={onSearch}
            onContact={openChat}
          />
        </Layout>
        <Layout flexBasis={[0, 23]} flexShrink={0} />
        <Layout flexBasis={[210, 210, 256]} display={['none', 'flex']} flexShrink={0}>
          {children}
        </Layout>
      </Row>
    </Layout>
  )
}
