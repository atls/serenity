import type { ComponentProps } from 'react'

import styled                  from '@emotion/styled'
import React                   from 'react'

import { Text }                from '@ui/text'

const Anchor = (
  props: ComponentProps<typeof Text> & React.AnchorHTMLAttributes<HTMLAnchorElement>
) => <Text {...props} as='a' />

export const Link = styled(Anchor)({
  textDecoration: 'none',
  cursor: 'pointer',
})
