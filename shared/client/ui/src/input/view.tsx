import type { InputProps }        from '@atls-ui-parts/input'

import { Input as HyperionInput } from '@atls-ui-parts/input'
import React                      from 'react'

import { appearance }             from './appearance.js'
import { control }                from './styles.css.js'
import { field }                  from './styles.css.js'

export const Input = ({ placeholder, ...props }: InputProps) => (
  <HyperionInput
    appearance={appearance}
    className={field}
    shape={{ className: control, elevation: 'md' }}
    aria-label={placeholder}
    placeholder={placeholder}
    {...props}
  />
)
