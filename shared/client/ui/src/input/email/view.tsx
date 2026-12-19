import type { ReactNode } from 'react'
import type { Ref }       from 'react'

import { useRef }         from 'react'
import React              from 'react'

import { Grid }           from '@serenity/ui/layout'
import { Text }           from '@serenity/ui/text'
import { Condition }      from '@ui/condition'

import { Input }          from '../view.js'
import { embedded }       from '../appearance.js'
import { splitAddress }   from './address.js'
import { editAddress }    from './address.js'
import { useCompact }     from './hook/hook.js'
import { address }        from './styles.css.js'
import { caption }        from './styles.css.js'
import { parts }          from './styles.css.js'
import { segment }        from './styles.css.js'
import { divider }        from './styles.css.js'

interface Props {
  id: string
  name: string
  submission: ReactNode
  ref?: Ref<HTMLInputElement>
  value: string
  disabled?: boolean
  onValueChange: (value: string) => void
  onBlur: () => void
  labels: { email: string; mailbox: string; domain: string }
}
const fields = ['mailbox', 'domain'] as const
export function EmailInput({
  id,
  name,
  submission,
  ref,
  value,
  disabled,
  onValueChange,
  onBlur,
  labels,
}: Props) {
  const domain = useRef<HTMLInputElement>(null)
  const split = useCompact()
  if (!split)
    return (
      <Input
        ref={ref}
        id={id}
        type='email'
        name={name}
        autoComplete='email'
        required
        disabled={disabled}
        placeholder={labels.email}
        value={value}
        onBlur={onBlur}
        onChange={(event) => {
          onValueChange(event.currentTarget.value)
        }}
      />
    )
  const addressParts = splitAddress(value)
  return (
    <Grid className={address} role='group' aria-label={labels.email}>
      <Text className={caption}>{labels.email}</Text>
      <Grid className={parts}>
        {submission}
        {fields.map((part) => (
          <React.Fragment key={part}>
            <Condition match={part === 'domain'}>
              <Text aria-hidden className={divider}>
                @
              </Text>
            </Condition>
            <Input
              ref={part === 'domain' ? domain : ref}
              id={part === 'domain' ? undefined : id}
              className={segment}
              appearance={embedded}
              disabled={disabled}
              inputMode='email'
              autoComplete={part === 'mailbox' ? 'email' : 'off'}
              required
              aria-label={labels[part]}
              value={addressParts[part]}
              onBlur={onBlur}
              onChange={(event) => {
                const text = event.currentTarget.value
                onValueChange(editAddress(value, part, text))
                if (part === 'mailbox' && text.includes('@')) domain.current?.focus()
              }}
            />
          </React.Fragment>
        ))}
      </Grid>
    </Grid>
  )
}
