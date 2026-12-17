import type { ButtonProps }         from '@atls-ui-parts/button'

import { Button as HyperionButton } from '@atls-ui-parts/button'
import React                        from 'react'

import { primary }                  from './appearance.js'
import { secondary }                from './appearance.js'
import { shape }                    from './styles.css.js'

export const Button = ({ selected, ...props }: ButtonProps & { selected?: boolean }) => (
  <HyperionButton shape={shape} appearance={selected ? secondary : primary} {...props} />
)
