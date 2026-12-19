import type { footerLinks }  from './links.js'

import { createIntl }        from 'react-intl/server'
import React                 from 'react'

import { Footer as Surface } from '@serenity/ui/layout'
import { Nav }               from '@serenity/ui/layout'
import { Box }               from '@serenity/ui/layout'
import { Link }              from '@serenity/ui/link'
import { VkIcon }            from '@ui/icons'
import { MaxIcon }           from '@ui/icons'
import { TelegramIcon }      from '@ui/icons'
import { ThreadsIcon }       from '@ui/icons'

import { messages }          from './locales/messages.js'
import { icon }              from './styles.css.js'
import { bar }               from './styles.css.js'
import { documents }         from './styles.css.js'
import { creator }           from './styles.css.js'
import { social }            from './styles.css.js'
import { link }              from './styles.css.js'
const legal = ['rules', 'offer', 'privacy', 'consent'] as const
const networks = [
  { key: 'vk', Icon: VkIcon },
  { key: 'max', Icon: MaxIcon },
  { key: 'telegram', Icon: TelegramIcon },
  { key: 'threads', Icon: ThreadsIcon },
] as const
export function Footer({
  links,
  locale,
}: {
  links: ReturnType<typeof footerLinks>
  locale: string
}) {
  const intl = createIntl({ locale, defaultLocale: 'ru' })
  return (
    <Surface className={bar}>
      <Nav className={documents} aria-label={intl.formatMessage(messages.links)}>
        {legal.map((key) => {
          const href = links[key]
          if (!href) return null
          return (
            <Link key={key} href={href} className={link}>
              {intl.formatMessage(messages[key])}
            </Link>
          )
        })}
      </Nav>
      <Link
        className={creator}
        href={links.creator}
        aria-label={intl.formatMessage(messages.credit)}
      >
        {intl.formatMessage(messages.credit)}
      </Link>
      <Box className={social}>
        {networks.map(({ key, Icon }) => {
          const href = links[key]
          if (!href) return null
          return (
            <Link key={key} href={href} aria-label={intl.formatMessage(messages[key])}>
              <Icon className={icon} aria-hidden focusable='false' />
            </Link>
          )
        })}
        {links.version}
      </Box>
    </Surface>
  )
}
