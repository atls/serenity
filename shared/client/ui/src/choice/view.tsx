import { useId }     from 'react'
import React         from 'react'

import * as styles   from './styles.css.js'
import { Box }       from '../layout/index.js'
import { Paragraph } from '../text/paragraph.js'
import { Text }      from '../text/view.js'

interface Props {
  name: string
  label: string
  options: ReadonlyArray<{ value: string; name: string }>
  value?: string
  required?: boolean
  error?: string
  onChange: (value: string) => void
}

export function Choice({ name, label, options, value, required, error, onChange }: Props) {
  const id = useId()
  return (
    <>
      <Box
        className={styles.field}
        role='radiogroup'
        aria-label={label}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? id : undefined}
      >
        {options.map((item) => (
          <label key={item.value} className={styles.option} htmlFor={`${id}-${item.value}`}>
            <input
              id={`${id}-${item.value}`}
              type='radio'
              name={name}
              value={item.value}
              className={styles.choice}
              checked={value === item.value}
              onChange={() => {
                onChange(item.value)
              }}
            />
            <Text display='flex' className={styles.label}>
              {item.name}
            </Text>
          </label>
        ))}
      </Box>
      {error && (
        <Paragraph id={id} role='alert' className={styles.error}>
          {error}
        </Paragraph>
      )}
    </>
  )
}
