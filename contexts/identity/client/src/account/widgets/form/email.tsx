import type { OryNodeInputProps } from '@ory/elements-react'

import { useRef }                 from 'react'
import { useSyncExternalStore }   from 'react'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { Input }                  from '@serenity/ui/input'
import { Text }                   from '@serenity/ui/text'
import { media }                  from '@serenity/theme/tokens'
import { embedded }               from '@serenity/ui/input'

import { messages }               from './locales/messages.js'
import { address }                from './styles.css.js'
import { divider }                from './styles.css.js'
import { parts }                  from './styles.css.js'
import { segment }                from './styles.css.js'
import { caption }                from './styles.css.js'

function subscribe(update: () => void) {
  const query = window.matchMedia(media.mobile)
  query.addEventListener('change', update)
  return () => {
    query.removeEventListener('change', update)
  }
}
const compact = () => window.matchMedia(media.mobile).matches
const server = () => false

export function Email({ inputProps }: Pick<OryNodeInputProps, 'inputProps'>) {
  const intl = useIntl()
  const split = useSyncExternalStore(subscribe, compact, server)
  const domain = useRef<HTMLInputElement>(null)
  const value = String(inputProps.value ?? '')
  const label = intl.formatMessage(messages.email)
  if (!split) return <Input {...inputProps} value={value} type='email' placeholder={label} />
  const separator = value.indexOf('@')
  const mailbox = separator < 0 ? value : value.slice(0, separator)
  const host = separator < 0 ? '' : value.slice(separator + 1)
  function update(text: string, right: boolean) {
    const complete = text.includes('@')
    const partial = right ? `${mailbox}@${text}` : `${text}@${host}`
    const next = complete ? text : partial
    inputProps.onChange(next === '@' ? '' : next)
    if (!right && complete) domain.current?.focus()
  }
  return (
    <div className={address} role='group' aria-label={label}>
      <Text className={caption}>{label}</Text>
      <div className={parts}>
        <input type='hidden' name={inputProps.name} value={value} disabled={inputProps.disabled} />
        <Input
          ref={inputProps.ref}
          id={inputProps.id}
          className={segment}
          appearance={embedded}
          disabled={inputProps.disabled}
          inputMode='email'
          autoComplete='email'
          required
          aria-label={intl.formatMessage(messages.mailbox)}
          value={mailbox}
          onBlur={inputProps.onBlur}
          onChange={(event) => {
            update(event.currentTarget.value, false)
          }}
        />
        <Text aria-hidden className={divider}>
          @
        </Text>
        <Input
          ref={domain}
          className={segment}
          appearance={embedded}
          disabled={inputProps.disabled}
          inputMode='email'
          autoComplete='off'
          required
          aria-label={intl.formatMessage(messages.domain)}
          value={host}
          onBlur={inputProps.onBlur}
          onChange={(event) => {
            update(event.currentTarget.value, true)
          }}
        />
      </div>
    </div>
  )
}
