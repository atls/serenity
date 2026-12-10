import type { ReactNode } from 'react'

import type { Size }      from './types.js'

import styled             from '@emotion/styled'
import { createElement }  from 'react'
import { Fragment }       from 'react'
import React              from 'react'

import { Addon }          from './Addon.js'

const Container = styled.div({
  width: '100%',
  display: 'flex',
})

export const Addons = ({
  size,
  addonBefore,
  addonAfter,
  children,
}: {
  size?: Size
  addonBefore?: ReactNode
  addonAfter?: ReactNode
  children?: ReactNode
}) => {
  if (!addonBefore && !addonAfter) {
    return createElement(Fragment, null, children)
  }

  return (
    <Container>
      {addonBefore && <Addon size={size}>{addonBefore}</Addon>}
      {children}
      {addonAfter && (
        <Addon position='after' size={size}>
          {addonAfter}
        </Addon>
      )}
    </Container>
  )
}
