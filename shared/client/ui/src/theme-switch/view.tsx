'use client'

import { useIntl }        from 'react-intl'
import React              from 'react'

import { Button }         from '@serenity/ui/button'

import { useThemeSwitch } from './hook/hook.js'
import { messages }       from './locales/messages.js'
import { surface }        from './styles.css.js'
import { corner }         from './styles.css.js'
import { slider }         from './styles.css.js'
import { track }          from './styles.css.js'
import { day }            from './styles.css.js'
import { night }          from './styles.css.js'
import { moon }           from './styles.css.js'
import { sun }            from './styles.css.js'
import { layer }          from './styles.css.js'

export function ThemeSwitch({
  initialDark = false,
  orbit = false,
}: {
  initialDark?: boolean
  orbit?: boolean
}) {
  const { active, canvas, toggle } = useThemeSwitch(initialDark)
  const intl = useIntl()
  return (
    <>
      <Button
        data-orbit-switch={orbit ? true : undefined}
        shape={orbit ? corner : slider}
        className={surface}
        aria-pressed={active}
        aria-label={intl.formatMessage(active ? messages.ice : messages.depth)}
        type='button'
        onClick={(event) => {
          toggle(event.currentTarget)
        }}
      >
        <span aria-hidden className={track}>
          <span className={day} />
          <span className={night} />
          <span className={moon} />
          <span className={sun} />
        </span>
      </Button>
      <canvas ref={canvas} aria-hidden className={layer} />
    </>
  )
}
