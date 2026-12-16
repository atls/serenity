import type { TitleProps }        from '@atls-ui-parts/text'

import { Title as HyperionTitle } from '@atls-ui-parts/text'
import React                      from 'react'

import { inherited }              from './typography.js'

export const Title = (props: TitleProps) => (
  <HyperionTitle display='block' margin={0} {...inherited} {...props} />
)
