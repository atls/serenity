import type { InputHTMLAttributes } from 'react'
import type { ReactNode }           from 'react'

import type { InputHookProps }      from './hooks/input-hook-props.js'
import type { Size }                from './parts/types.js'

import React                        from 'react'

import { Addons }                   from './parts/index.js'
import { Attachments }              from './parts/index.js'
import { StyledInput }              from './parts/index.js'
import { useHooks }                 from './hooks/index.js'

interface InputProps
  extends
    Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'prefix' | 'size'>,
    InputHookProps {
  size?: Size
  prefix?: ReactNode
  suffix?: ReactNode
  invalid?: boolean
  border?: string
  borderRight?: string
}

const Input = ({ size = 'normal', ...props }: InputProps) => {
  const inputProps = { size, ...props }
  const hooksProps = useHooks(inputProps)
  const finalProps = { ...inputProps, ...hooksProps }

  return (
    <Addons {...finalProps}>
      <Attachments {...finalProps}>
        <StyledInput {...finalProps} />
      </Attachments>
    </Addons>
  )
}

export { Input }
