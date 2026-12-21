'use client'

import './transition.css.js'

import { useIntl }        from 'react-intl'
import React              from 'react'

import { Button }         from '@serenity/ui/button'
import { Text }           from '@serenity/ui/text'
import { quiet }          from '@serenity/ui/button'

import { useThemeSwitch } from './hook/hook.js'
import { messages }       from './locales/messages.js'
import { surface }        from './styles.css.js'
import { track }          from './styles.css.js'
import { day }            from './symbols.css.js'
import { night }          from './symbols.css.js'
import { moon }           from './symbols.css.js'
import { sun }            from './symbols.css.js'
import { corner }         from './variants.css.js'
import { compact }        from './variants.css.js'
import { slider }         from './variants.css.js'

export function ThemeSwitch({
  initialDark = false,
  orbit = false,
}: {
  initialDark?: boolean
  orbit?: boolean | 'compact'
}) {
  const { active, toggle } = useThemeSwitch(initialDark, Boolean(orbit))
  let shape = slider
  if (orbit) shape = corner
  if (orbit === 'compact') shape = compact
  const intl = useIntl()
  return (
    <Button
      appearance={quiet}
      shape={shape}
      className={surface}
      aria-pressed={active}
      aria-label={intl.formatMessage(active ? messages.ice : messages.depth)}
      type='button'
      onClick={toggle}
    >
      <Text aria-hidden className={track}>
        <Text className={day} />
        <Text className={night} />
        <Text className={moon} />
        <Text className={sun} />
      </Text>
    </Button>
  )
}
