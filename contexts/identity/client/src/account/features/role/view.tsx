import type { useRoleChoice } from './model/useRoleChoice.js'

import { useId }              from 'react'
import { useIntl }            from 'react-intl'
import React                  from 'react'

import { field }              from './styles.css.js'
import { option }             from './styles.css.js'
import { choice }             from './styles.css.js'
import { label }              from './styles.css.js'
import { error }              from './styles.css.js'

export const RoleChoice = ({
  selected,
  choose,
  required,
  invalid,
}: ReturnType<typeof useRoleChoice>) => {
  const id = useId()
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
    <>
      <div
        className={field}
        role='radiogroup'
        aria-label={prompt}
        aria-required='true'
        aria-invalid={invalid}
        aria-describedby={invalid ? id : undefined}
      >
        {choices.map(({ value, name }) => (
          <label key={value} className={option} htmlFor={`${id}-${value}`}>
            <input
              id={`${id}-${value}`}
              type='radio'
              name='traits.role'
              value={value}
              className={choice}
              checked={value === selected}
              onChange={() => {
                choose(value)
              }}
            />
            <span className={label}>{name}</span>
          </label>
        ))}
      </div>
      {invalid && (
        <div id={id} role='alert' className={error}>
          {prompt}
        </div>
      )}
    </>
  )
}
