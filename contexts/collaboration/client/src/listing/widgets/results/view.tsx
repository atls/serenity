import type { ReactNode } from 'react'

import React              from 'react'

import { Layout }         from '@ui/layout'
import { Row }            from '@ui/layout'

interface Props {
  children: ReactNode
  filters: ReactNode
  variant: 'projects' | 'specialists'
}

export function ResultsLayout({ children, filters, variant }: Props) {
  const specialists = variant === 'specialists'
  return (
    <Layout justifyContent='center'>
      <Row maxWidth={1200} px={[20, 20, 40]} pt={40} boxSizing='border-box'>
        <Layout flexGrow={1} overflow={specialists ? 'hidden' : undefined}>
          {children}
        </Layout>
        <Layout flexBasis={[0, specialists ? 23 : 24]} flexShrink={specialists ? 0 : undefined} />
        <Layout
          flexBasis={specialists ? [210, 210, 256] : [200, 216, 256]}
          display={['none', 'flex']}
          flexShrink={0}
        >
          {filters}
        </Layout>
      </Row>
    </Layout>
  )
}
