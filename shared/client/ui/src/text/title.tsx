import type { TitleProps } from '@atls-ui-parts/text'

import { Title as Base }   from '@atls-ui-parts/text'
import React               from 'react'

export const Title = (props: TitleProps) => <Base display='block' margin={0} {...props} />
