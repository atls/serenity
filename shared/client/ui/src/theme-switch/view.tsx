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
import { trail }          from './styles.css.js'
import { moon }           from './symbols.css.js'
import { sun }            from './symbols.css.js'
import { corner }         from './variants.css.js'
import { compact }        from './variants.css.js'

export function ThemeSwitch({
  initialDark = false,
  orbit = true,
}: {
  initialDark?: boolean
  orbit?: boolean | 'compact'
}) {
  const { active, toggle, canvas } = useThemeSwitch(initialDark, Boolean(orbit))
  const shape = orbit === 'compact' ? compact : corner
  const intl = useIntl()
  return (
    <>
      <Button
        appearance={quiet}
        shape={shape}
        className={surface}
        aria-pressed={active}
        aria-label={intl.formatMessage(active ? messages.ice : messages.depth)}
        type='button'
        onClick={toggle}
      >
        <Text aria-hidden data-sky='' className={track}>
          <Text className={moon} />
          <Text className={sun} />
        </Text>
      </Button>
      <canvas ref={canvas} aria-hidden width={0} height={0} className={trail} />
    </>
  )
}
