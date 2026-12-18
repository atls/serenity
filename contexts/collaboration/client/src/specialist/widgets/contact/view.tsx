import { useUser } from '@atls/react-user'
import { useIntl } from 'react-intl'
import React       from 'react'

import { Button }  from '@serenity/ui/button'
import { Link }    from '@serenity/ui/link'
import { action }  from '@serenity/ui/layout'
import { useChat } from '@ui/chat'

import messages    from '../../locales/messages.js'
export function Contact({
  id,
  name,
  photo,
  href,
  path,
}: {
  path?: string
  id: string
  name: string
  photo?: string
  href?: string
}) {
  const user: unknown = useUser()
  const intl = useIntl()
  const { openChat } = useChat('chat')
  const label = intl.formatMessage(messages.contact)
  if (!user) {
    if (!href) return null
    const login = new URL(href)
    const back = login.searchParams.get('return_to')
    if (path && back) login.searchParams.set('return_to', new URL(path, back).href)
    return (
      <Link className={action} href={login.href} variant='standalone'>
        {label}
      </Link>
    )
  }
  return (
    <Button
      type='button'
      shape={action}
      onClick={() => {
        openChat({ id, name, photo: photo ?? null })
      }}
    >
      {label}
    </Button>
  )
}
