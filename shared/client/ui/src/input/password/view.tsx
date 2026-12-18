import type { PasswordInputProps }           from '@atls-ui-parts/input'

import type { Level }                        from './meter.js'

import { PasswordInput as HyperionPassword } from '@atls-ui-parts/input'
import React                                 from 'react'

import { Box }                               from '../../layout/index.js'
import { Text }                              from '../../text/index.js'
import { Meter }                             from './meter.js'
import { appearance }                        from '../appearance.js'
import { control }                           from '../styles.css.js'
import { field }                             from '../styles.css.js'
import { wrapper }                           from './styles.css.js'
import { status }                            from './styles.css.js'

type Props = PasswordInputProps & { feedback?: { level: Level; label: string } | null }

export function PasswordInput({ placeholder, feedback, ...props }: Props) {
  const input = (
    <HyperionPassword
      appearance={appearance}
      className={field}
      shape={{ className: control, elevation: 'md' }}
      aria-label={placeholder}
      placeholder={placeholder}
      {...props}
    />
  )
  if (feedback === undefined) return input
  return (
    <Box className={wrapper}>
      {input}
      <Meter level={feedback?.level} />
      <Text role='status' className={status}>
        {feedback?.label}
      </Text>
    </Box>
  )
}
