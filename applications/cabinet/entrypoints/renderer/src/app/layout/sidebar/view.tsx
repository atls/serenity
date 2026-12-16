import type { Member }     from '@identity/client/account/settings'

import type { Navigation } from '../../navigation.js'

import { Avatar }          from '@serenity/ui/avatar'
import { Box }             from '@serenity/ui/layout'
import { Nav }             from '@serenity/ui/layout'
import { Link }            from '@serenity/ui/link'
import { Text }            from '@serenity/ui/text'

import * as styles         from './styles.css.js'
import { getIntl }         from '../../intl.js'
import { messages }        from '../locales/messages.js'

export function Sidebar({ member, links }: { member: Member; links: Navigation }) {
  const intl = getIntl()
  const { firstName, lastName } = member.profile?.personalInformation ?? {}
  return (
    <Box role='complementary' flexDirection='column' className={styles.panel}>
      <Box className={styles.account}>
        <Avatar
          aria-hidden
          alt=''
          name={firstName}
          src={member.profile?.photo?.url ?? undefined}
          size={44}
        />
        <Box flexDirection='column' className={styles.identity}>
          <Text className={styles.fullName}>
            {firstName} {lastName}
          </Text>
          <Text className={styles.role}>
            {intl.formatMessage(
              member.profile?.type === 'customer' ? messages.customer : messages.specialist
            )}
          </Text>
        </Box>
      </Box>
      <Nav aria-label={intl.formatMessage(messages.cabinet)} className={styles.menu}>
        <Link aria-current='page' href='/settings'>
          {intl.formatMessage(messages.settings)}
        </Link>
        <Link href={links.security}>{intl.formatMessage(messages.security)}</Link>
        <Link href={links.logout}>{intl.formatMessage(messages.signOut)}</Link>
      </Nav>
    </Box>
  )
}
