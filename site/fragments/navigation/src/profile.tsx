import type { ReactNode }         from 'react'
import type { IntlShape }         from 'react-intl'

import type { NavigationProfile } from './hook/hook.js'

import React                      from 'react'

import { Avatar }                 from '@serenity/ui/avatar'
import { Button }                 from '@serenity/ui/button'
import { Box }                    from '@serenity/ui/layout'
import { Text }                   from '@serenity/ui/text'
import { DropdownTrigger }        from '@ui/dropdown'
import { ArrowDownIcon }          from '@ui/icons'

import * as styles                from './styles.css.js'
import messages                   from './locales/messages.js'

interface ProfileProps extends Pick<NavigationProfile, 'name' | 'photo'> {
  intl: IntlShape
  children: ReactNode
}

export const Profile = ({ name, photo, intl, children }: ProfileProps) => (
  <Box className={styles.profile}>
    <DropdownTrigger
      menu={
        <Box flexDirection='column' className={styles.actions}>
          {children}
        </Box>
      }
    >
      <Button
        selected
        type='button'
        aria-label={name || intl.formatMessage(messages.settings)}
        trailingAddon={<ArrowDownIcon color='currentColor' width={12} />}
      >
        <Avatar aria-hidden alt='' name={name} size={32} src={photo?.url} />
        <Text className={styles.name}>{name}</Text>
      </Button>
    </DropdownTrigger>
  </Box>
)
