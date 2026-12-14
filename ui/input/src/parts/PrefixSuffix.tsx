import type { ReactNode }   from 'react'
import type { styleFn }     from 'styled-system'

import type { PrefixProps } from './types.js'
import type { SuffixProps } from './types.js'

import styled               from '@emotion/styled'
import { switchProp }       from 'styled-tools'

const base: styleFn = () => ({
  position: 'absolute',
  lineHeight: 0,
  zIndex: 2,
  top: 0,
  bottom: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxSizing: 'border-box',
})

const size = switchProp('size', () => ({
  normal: {
    width: 56,
  },
  medium: {
    width: 60,
  },
  large: {
    width: 64,
  },
}))

const offset: styleFn = switchProp('size', ({
  prefix,
  suffix,
}: {
  prefix?: ReactNode
  suffix?: ReactNode
}) => ({
  normal: {
    paddingLeft: prefix ? 56 : null,
    paddingRight: suffix ? 56 : null,
  },
  medium: {
    paddingLeft: prefix ? 60 : null,
    paddingRight: suffix ? 60 : null,
  },
  large: {
    paddingLeft: prefix ? 64 : null,
    paddingRight: suffix ? 64 : null,
  },
}))

const Prefix = styled.span<PrefixProps>(
  {
    left: 0,
  },
  base,
  size
)

const Suffix = styled.span<SuffixProps>(
  {
    right: 0,
  },
  base,
  size
)

export { Prefix, Suffix, offset }
