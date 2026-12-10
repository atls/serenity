import styled          from '@emotion/styled'
import { boxShadow }   from 'styled-system'
import React           from 'react'

import { StyledInput } from './parts/index.js'

interface TextareaProps extends Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  'onChange'
> {
  size?: 'large' | 'normal' | 'small'
  boxShadow?: string
  onChange?: (value: string) => void
}

const Input = ({ onChange, ...props }: TextareaProps) => (
  <StyledInput
    {...props}
    as='textarea'
    onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => onChange?.(event.target.value)}
  />
)

const Base = styled(Input)(
  () => ({
    padding: '17px 20px',
    resize: 'none' as const,
    height: 'auto',
  }),
  boxShadow
)

const Textarea = ({ size = 'normal', ...props }: React.ComponentProps<typeof Base>) => (
  <Base {...props} size={size} />
)

export { Textarea }
