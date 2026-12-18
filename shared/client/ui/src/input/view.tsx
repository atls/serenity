import type { TextareaProps }                from '@atls-ui-parts/input'
import type { PasswordInputProps }           from '@atls-ui-parts/input'
import type { InputProps }                   from '@atls-ui-parts/input'

import { Textarea as BaseTextarea }          from '@atls-ui-parts/input'
import { PasswordInput as HyperionPassword } from '@atls-ui-parts/input'
import { Input as HyperionInput }            from '@atls-ui-parts/input'
import React                                 from 'react'

import { appearance }                        from './appearance.js'
import { control }                           from './styles.css.js'
import { field }                             from './styles.css.js'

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

export const PasswordInput = ({ placeholder, ...props }: PasswordInputProps) => (
  <HyperionPassword
    appearance={appearance}
    className={field}
    shape={{ className: control, elevation: 'md' }}
    aria-label={placeholder}
    placeholder={placeholder}
    {...props}
  />
)

export const Textarea = ({ placeholder, ...props }: TextareaProps) => (
  <BaseTextarea
    appearance={appearance}
    className={field}
    shape={{ className: control, elevation: 'md' }}
    aria-label={placeholder}
    placeholder={placeholder}
    {...props}
  />
)
