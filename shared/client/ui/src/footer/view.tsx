'use client'

import type { footerLinks }  from './links.js'

import { useIntl }           from 'react-intl'
import React                 from 'react'

import { Footer as Surface } from '@serenity/ui/layout'
import { Nav }               from '@serenity/ui/layout'
import { Box }               from '@serenity/ui/layout'
import { Link }              from '@serenity/ui/link'

import { SocialIcon }        from './icon.js'
import { messages }          from './locales/messages.js'
import { bar }               from './styles.css.js'
import { documents }         from './styles.css.js'
import { creator }           from './styles.css.js'
import { social }            from './styles.css.js'
import { link }              from './styles.css.js'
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
            <Link key={key} href={href} aria-label={intl.formatMessage(messages[key])}>
              <SocialIcon name={key} />
            </Link>
          )
        })}
        {links.version}
      </Box>
    </Surface>
  )
}
