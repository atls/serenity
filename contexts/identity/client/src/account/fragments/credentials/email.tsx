import type { OryNodeInputProps } from '@ory/elements-react'

import { useRef }                 from 'react'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { Input }                  from '@serenity/ui/input'
import { Grid }                   from '@serenity/ui/layout'
import { Text }                   from '@serenity/ui/text'
import { embedded }               from '@serenity/ui/input'

import { DefaultInput }           from './defaults.js'
import { splitAddress }           from './address.js'
import { editAddress }            from './address.js'
import { useCompact }             from './hook/hook.js'
import { messages }               from './locales/messages.js'
import { address }                from './styles.css.js'
import { caption }                from './styles.css.js'
import { parts }                  from './styles.css.js'
import { segment }                from './styles.css.js'
import { divider }                from './styles.css.js'
const fields = ['mailbox', 'domain'] as const
export function Email(props: OryNodeInputProps) {
  const { inputProps } = props
  const intl = useIntl()
  const domain = useRef<HTMLInputElement>(null)
  const value = String(inputProps.value ?? '')
  const label = intl.formatMessage(messages.email)
  const split = useCompact()
  if (!split) return <Input {...inputProps} value={value} type='email' placeholder={label} />
  const addressParts = splitAddress(value)
  return (
    <Grid className={address} role='group' aria-label={label}>
      <Text className={caption}>{label}</Text>
      <Grid className={parts}>
        <DefaultInput
          {...props}
          inputProps={{
            ...inputProps,
            id: `${inputProps.id}-value`,
            type: 'hidden',
            ref: () => undefined,
            value,
          }}
        />
        {fields.map((part) => (
          <React.Fragment key={part}>
            {part === 'domain' && (
              <Text aria-hidden className={divider}>
                @
              </Text>
            )}
            <Input
              ref={part === 'domain' ? domain : inputProps.ref}
              id={part === 'domain' ? undefined : inputProps.id}
              className={segment}
              appearance={embedded}
              disabled={inputProps.disabled}
              inputMode='email'
              autoComplete={part === 'mailbox' ? 'email' : 'off'}
              required
              aria-label={intl.formatMessage(messages[part])}
              value={addressParts[part]}
              onBlur={inputProps.onBlur}
              onChange={(event) => {
                const text = event.currentTarget.value
                inputProps.onChange(editAddress(value, part, text))
                if (part === 'mailbox' && text.includes('@')) domain.current?.focus()
              }}
            />
          </React.Fragment>
        ))}
      </Grid>
    </Grid>
  )
}
