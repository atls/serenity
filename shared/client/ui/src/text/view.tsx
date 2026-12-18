import type { TextProps } from '@atls-ui-parts/text'

import { Text as Base }   from '@atls-ui-parts/text'
import React              from 'react'

export const Text = (props: TextProps) => <Base display='inline' {...props} />
