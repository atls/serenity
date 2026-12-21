import type { OryNodeInputProps } from '@ory/elements-react'

import { useState }               from 'react'
import { useContext }             from 'react'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { PasswordInput }          from '@serenity/ui/input'
import { Input }                  from '@serenity/ui/input'
import { Box }                    from '@serenity/ui/layout'
import { Link }                   from '@serenity/ui/link'
import { Text }                   from '@serenity/ui/text'
import { Condition }              from '@ui/condition'

import { Destinations }           from '../navigation.js'
import { messages }               from '../locales/messages.js'
import { notify }                 from '../styles.css.js'
import { useStrength }            from './hook/hook.js'
import { recover }                from './styles.css.js'
import { wrapper }                from './styles.css.js'

export function Password({
  inputProps,
  login,
  confirm,
}: Pick<OryNodeInputProps, 'inputProps'> & { login: boolean; confirm: boolean }) {
  const intl = useIntl()
  const { recovery } = useContext(Destinations)
  const [repeat, setRepeat] = useState('')
  const value = String(inputProps.value ?? '')
  const placeholder = intl.formatMessage(messages.password)
  const mismatch = repeat.length > 0 && repeat !== value
  const reveal = {
    showLabel: intl.formatMessage(messages.show),
    hideLabel: intl.formatMessage(messages.hide),
    autoComplete: 'new-password',
  }
  const level = useStrength(login ? '' : value)
  if (login)
    return (
      <Box className={wrapper}>
        <Input
          {...inputProps}
          value={value}
          type='password'
          placeholder={placeholder}
          inputStyle={{ paddingRight: 112 }}
        />
        <Link className={recover} href={recovery} decoration='always'>
          {intl.formatMessage(messages.recovery)}
        </Link>
      </Box>
    )
  return (
    <>
      <PasswordInput
        {...inputProps}
        {...reveal}
        value={value}
        placeholder={placeholder}
        feedback={level && { level, label: intl.formatMessage(messages[level]) }}
      />
      <Condition match={confirm}>
        <PasswordInput
          {...reveal}
          ref={(node) => {
            node?.setCustomValidity(mismatch ? intl.formatMessage(messages.mismatch) : '')
          }}
          required
          placeholder={intl.formatMessage(messages.confirm)}
          aria-invalid={mismatch}
          value={repeat}
          onValueChange={setRepeat}
        />
        <Condition match={mismatch}>
          <Text role='alert' className={notify}>
            {intl.formatMessage(messages.mismatch)}
          </Text>
        </Condition>
      </Condition>
    </>
  )
}
