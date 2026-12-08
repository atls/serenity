import { boxShadow }   from 'styled-system'
import React           from 'react'

import styled          from '@emotion/styled'

import { StyledInput } from './parts/index.js'

const Input = ({ onChange, ...props }) => (
  <StyledInput {...props} onChange={({ target: { value } }) => onChange && onChange(value)} />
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
  <Base {...props} as='textarea' size={size} />
)

export { Textarea }
