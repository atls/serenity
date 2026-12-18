import type { Drawer as Props } from './interfaces/drawer.js'

import React                    from 'react'

import { Button }               from '@serenity/ui/button'
import { Submit }               from '@serenity/ui/button'
import { Nav }                  from '@serenity/ui/layout'
import { Link }                 from '@serenity/ui/link'
import { quiet }                from '@serenity/ui/button'

import { tray }                 from './styles.css.js'
import { catalog }              from './styles.css.js'
import { plain }                from './styles.css.js'
import messages                 from './locales/messages.js'

export function Drawer({ intl, type, visible, onClose, onOpenCatalog, menu, signedIn }: Props) {
  if (!visible) return null
  return (
    <Nav className={tray} flexDirection='column'>
      <Button type='button' shape={catalog} appearance={quiet} onClick={onOpenCatalog}>
        {intl.formatMessage(messages.catalog)}
      </Button>
      <Link className={plain} href='/specialists' onClick={onClose}>
        {intl.formatMessage(messages.specialists)}
      </Link>
      <Link className={plain} href='/projects' onClick={onClose}>
        {intl.formatMessage(messages.orders)}
      </Link>
      {type === 'specialist' && menu.repliesUrl && (
        <Link href={menu.repliesUrl}>{intl.formatMessage(messages.myReplies)}</Link>
      )}
      {type === 'specialist' && menu.portfolioUrl && (
        <Link href={menu.portfolioUrl}>{intl.formatMessage(messages.portfolio)}</Link>
      )}
      {type === 'customer' && menu.projectsUrl && (
        <Link href={menu.projectsUrl}>{intl.formatMessage(messages.myProjects)}</Link>
      )}
      {type === 'customer' && menu.newProjectUrl && (
        <Link href={menu.newProjectUrl}>{intl.formatMessage(messages.newMyProjects)}</Link>
      )}
      {signedIn ? (
        <>
          <Link href={menu.settingsUrl}>{intl.formatMessage(messages.settings)}</Link>
          <Submit action={menu.logoutUrl}>{intl.formatMessage(messages.logout)}</Submit>
        </>
      ) : (
        <>
          <Link href={menu.loginUrl}>{intl.formatMessage(messages.login)}</Link>
          <Link href={menu.registrationUrl}>{intl.formatMessage(messages.register)}</Link>
        </>
      )}
    </Nav>
  )
}
