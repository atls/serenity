import type { ComponentProps } from 'react'

import styled                  from '@emotion/styled'
import React                   from 'react'

import { Text }                from '@ui/text'

const Anchor = ({
  component = 'a',
  ...props
}: ComponentProps<typeof Text> &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    component?: React.ElementType
    prefetch?: boolean
  }) => <Text {...props} as={component} />

export const Link = styled(Anchor)({
  textDecoration: 'none',
  cursor: 'pointer',
})
