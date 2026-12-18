import { useUser }  from '@atls/react-user'
import { useIntl }  from 'react-intl'
import React        from 'react'

import { Button }   from '@serenity/ui/button'
import { Link }     from '@serenity/ui/link'
import { ChatIcon } from '@ui/icons'
import { action }   from '@serenity/ui/layout'
import { useChat }  from '@ui/chat'

import { icon }     from './styles.css.js'
import { trigger }  from './styles.css.js'
import messages     from '../../locales/messages.js'
export function Contact({
  id,
  name,
  photo,
  href,
  path,
  compact = false,
}: {
  compact?: boolean
  path?: string
  id: string
  name: string
  photo?: string
  href?: string
}) {
  const user: unknown = useUser()
  const intl = useIntl()
  const { openChat } = useChat('chat')
  const label = compact
    ? intl.formatMessage(messages.write, { name })
    : intl.formatMessage(messages.contact)
  const content = compact ? <ChatIcon aria-hidden className={icon} /> : label
  const shape = compact ? trigger : action
  if (!user) {
    if (!href) return null
    const login = new URL(href)
    const back = login.searchParams.get('return_to')
    if (path && back) login.searchParams.set('return_to', new URL(path, back).href)
    return (
      <Link aria-label={label} className={shape} href={login.href} variant='standalone'>
        {content}
      </Link>
    )
  }
  return (
    <Button
      type='button'
      aria-label={label}
      shape={shape}
      onClick={() => {
        openChat({ id, name, photo: photo ?? null })
      }}
    >
      {content}
    </Button>
  )
}
