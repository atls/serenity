'use client'

import { useEffect } from 'react'
import { useState }  from 'react'
import { useIntl }   from 'react-intl'
import React         from 'react'

import { Button }    from '../button/view.js'
import { Box }       from '../layout/index.js'
import { primary }   from '../button/appearance.js'
import { quiet }     from '../button/appearance.js'
import { messages }  from './locales/messages.js'
import { action }    from './styles.css.js'
import { switcher }  from './styles.css.js'

export function ThemeSwitch() {
  const intl = useIntl()
  const [dark, setDark] = useState(false)
  useEffect(() => {
    const root = document.documentElement
    const stored = document.cookie
      .split('; ')
      .find((item) => item.startsWith('serenity-theme='))
      ?.split('=')[1]
    if (stored === 'light' || stored === 'dark') root.dataset.theme = stored
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      setDark(root.dataset.theme ? root.dataset.theme === 'dark' : media.matches)
    }
    apply()
    media.addEventListener('change', apply)
    return () => {
      media.removeEventListener('change', apply)
    }
  }, [])
  const select = (value: 'dark' | 'light') => {
    document.documentElement.dataset.theme = value
    document.cookie = `serenity-theme=${value}; Path=/; Max-Age=31536000; SameSite=Lax`
    setDark(value === 'dark')
  }
  return (
    <Box className={switcher} role='group' aria-label={intl.formatMessage(messages.label)}>
      <Button
        shape={action}
        type='button'
        aria-label={intl.formatMessage(messages.light)}
        appearance={dark ? quiet : primary}
        aria-pressed={!dark}
        onClick={() => {
          select('light')
        }}
      >
        <svg
          width='20'
          height='20'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.5'
          aria-hidden
        >
          <circle cx='12' cy='12' r='4' />
          <path d='M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3' />
        </svg>
      </Button>
      <Button
        shape={action}
        type='button'
        aria-label={intl.formatMessage(messages.dark)}
        appearance={dark ? primary : quiet}
        aria-pressed={dark}
        onClick={() => {
          select('dark')
        }}
      >
        <svg
          width='20'
          height='20'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.5'
          aria-hidden
        >
          <path d='M21 15A9.2 9.2 0 0 1 9 3a9.3 9.3 0 1 0 12 12Z' />
        </svg>
      </Button>
    </Box>
  )
}
