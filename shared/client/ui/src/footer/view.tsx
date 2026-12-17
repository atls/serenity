'use client'

import type { footerLinks }  from './links.js'

import { useIntl }           from 'react-intl'
import React                 from 'react'

import { Footer as Surface } from '@serenity/ui/layout'
import { Nav }               from '@serenity/ui/layout'
import { Box }               from '@serenity/ui/layout'
import { Link }              from '@serenity/ui/link'

import { messages }          from './locales/messages.js'
import { bar }               from './styles.css.js'
import { documents }         from './styles.css.js'
import { creator }           from './styles.css.js'
import { social }            from './styles.css.js'
import { icon }              from './styles.css.js'
import { link }              from './styles.css.js'
const resources = {
  vk: new URL('./assets/vk.svg', import.meta.url),
  max: new URL('./assets/max.svg', import.meta.url),
  telegram: new URL('./assets/telegram.svg', import.meta.url),
  threads: new URL('./assets/threads.svg', import.meta.url),
}
const legal = ['rules', 'offer', 'privacy', 'consent'] as const
const networks = ['vk', 'max', 'telegram', 'threads'] as const
export function Footer({ links }: { links: ReturnType<typeof footerLinks> }) {
  const intl = useIntl()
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
        {networks.map((key) => {
          const href = links[key]
          if (!href) return null
          return (
            <Link key={key} href={href} aria-label={key}>
              <span className={icon} style={{ maskImage: `url("${resources[key].href}")` }} />
            </Link>
          )
        })}
        {links.version}
      </Box>
    </Surface>
  )
}
