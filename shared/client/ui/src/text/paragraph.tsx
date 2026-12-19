import type { ParagraphProps } from '@atls-ui-parts/text'

import { Paragraph as Base }   from '@atls-ui-parts/text'
import React                   from 'react'

export const Paragraph = (props: ParagraphProps) => <Base display='block' {...props} />
