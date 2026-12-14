import type { ReactNode } from 'react'

import type { Size }      from './types.js'

import styled             from '@emotion/styled'
import { Fragment }       from 'react'
import { createElement }  from 'react'
import React              from 'react'

import { Prefix }         from './PrefixSuffix.js'
import { Suffix }         from './PrefixSuffix.js'

const Container = styled.span({
  display: 'flex',
  position: 'relative',
  alignItems: 'center',
  width: '100%',
})

export const Attachments = ({
  size,
  prefix,
  suffix,
  children,
}: {
  size?: Size
  prefix?: ReactNode
  suffix?: ReactNode
  children?: ReactNode
}) => {
  if (!prefix && !suffix) {
    return createElement(Fragment, null, children)
  }

  return (
    <Container>
      {prefix && <Prefix size={size}>{prefix}</Prefix>}
      {children}
      {suffix && <Suffix size={size}>{suffix}</Suffix>}
    </Container>
  )
}
