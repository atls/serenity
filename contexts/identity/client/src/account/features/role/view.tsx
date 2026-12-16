import type { useRoleChoice } from './hook/hook.js'

import { useIntl }            from 'react-intl'
import React                  from 'react'

import { Choice }             from '@serenity/ui/choice'

export const RoleChoice = ({
  selected,
  choose,
  required,
  invalid,
}: ReturnType<typeof useRoleChoice>) => {
  const intl = useIntl()
  if (!required) return null
  const prompt = intl.formatMessage({
    id: '@identity/client.account.role.required',
    defaultMessage: 'Выберите, кем вы регистрируетесь',
  })
  const choices = [
    {
      value: 'specialist',
      name: intl.formatMessage({
        id: '@identity/registration-fragment.specialist',
        defaultMessage: 'Я исполнитель',
      }),
    },
    {
      value: 'customer',
      name: intl.formatMessage({
        id: '@identity/registration-fragment.customer',
        defaultMessage: 'Я заказчик',
      }),
    },
  ]
  return (
    <Choice
      name='traits.role'
      label={prompt}
      required={required}
      options={choices}
      value={selected}
      error={invalid ? prompt : undefined}
      onChange={choose}
    />
  )
}
