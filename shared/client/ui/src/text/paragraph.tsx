import type { ParagraphProps }            from '@atls-ui-parts/text'

import { Paragraph as HyperionParagraph } from '@atls-ui-parts/text'
import React                              from 'react'

import { inherited }                      from './typography.js'

export const Paragraph = (props: ParagraphProps) => (
  <HyperionParagraph display='block' {...inherited} {...props} />
)
