import type { ReactNode }     from 'react'
import type { IntlShape }     from 'react-intl'

import React                  from 'react'

import { Mark }               from '@serenity/ui/brand'
import { Button }             from '@serenity/ui/button'
import { Nav }                from '@serenity/ui/layout'
import { Link }               from '@serenity/ui/link'
import { Drawer as UIDrawer } from '@ui/drawer'

import * as styles            from './styles.css.js'
import messages               from './locales/messages.js'

interface DrawerProps {
  intl: IntlShape
  children: ReactNode
  visible: boolean
  onClose: () => void
  onOpenCatalog: () => void
}

export const Drawer = ({ intl, visible, onClose, onOpenCatalog, children }: DrawerProps) => (
  <UIDrawer visible={visible} onClose={onClose}>
    <Nav flexDirection='column' className={styles.drawer}>
      <Link href='/' onClick={onClose}>
        <Mark />
      </Link>
      <Button
        onClick={() => {
          onClose()
          onOpenCatalog()
        }}
      >
        {intl.formatMessage(messages.catalog)}
      </Button>
      <Link href='/specialists' onClick={onClose}>
        {intl.formatMessage(messages.specialists)}
      </Link>
      <Link href='/projects' onClick={onClose}>
        {intl.formatMessage(messages.orders)}
      </Link>
      {children}
    </Nav>
  </UIDrawer>
)
