'use client'

import { useUser }     from '@atls/react-user'
import { useContext }  from 'react'
import { useIntl }     from 'react-intl'
import React           from 'react'

import { ChatSession } from '@collaboration/client/discussion/session'
import { Button }      from '@serenity/ui/button'
import { Link }        from '@serenity/ui/link'
import { Text }        from '@serenity/ui/text'
import { ChatIcon }    from '@ui/icons'
import { action }      from '@serenity/ui/layout'
import { caption }     from '@serenity/ui/layout'

import { icon }        from './styles.css.js'
import { trigger }     from './styles.css.js'
import messages        from './locales/messages.js'
export function Contact({
  id,
  name,
  photo,
  href,
  compact = false,
}: {
  compact?: boolean
  id: string
  name: string
  photo?: string
  href?: string
}) {
  const user: unknown = useUser()
  const intl = useIntl()
  const session = useContext(ChatSession)
  const label = compact
    ? intl.formatMessage(messages.write, { name })
    : intl.formatMessage(messages.contact)
  const content = compact ? <ChatIcon aria-hidden className={icon} /> : label
  const shape = compact ? trigger : action
  if (!user) {
    if (!href) return null
    return (
      <Link
        action={compact ? 'icon' : 'primary'}
        aria-label={label}
        className={shape}
        href={href}
        variant='standalone'
      >
        {content}
      </Link>
    )
  }
  if (user === id) return null
  if (!session) return <Text className={caption}>{intl.formatMessage(messages.unavailable)}</Text>
  return (
    <Button
      type='button'
      aria-label={label}
      shape={shape}
      onClick={() => {
        session.open({ id, name, photo: photo ?? null })
      }}
    >
      {content}
    </Button>
  )
}
