import type { TextProps }       from '@atls-ui-parts/text'

import { Text as HyperionText } from '@atls-ui-parts/text'
import React                    from 'react'

import { inherited }            from './typography.js'

export const Text = (props: TextProps) => (
  <HyperionText display='inline' {...inherited} {...props} />
)
