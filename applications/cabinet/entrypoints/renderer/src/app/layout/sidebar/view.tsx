import type { Member }     from '@identity/client/account/settings'

import type { Navigation } from '../../navigation.js'

import { Avatar }          from '@serenity/ui/avatar'
import { Box }             from '@serenity/ui/layout'
import { Nav }             from '@serenity/ui/layout'
import { Link }            from '@serenity/ui/link'
import { Text }            from '@serenity/ui/text'

import * as styles         from './styles.css.js'

export function Sidebar({ member, links }: { member: Member; links: Navigation }) {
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
            {member.profile?.type === 'customer' ? 'Заказчик' : 'Исполнитель'}
          </Text>
        </Box>
      </Box>
      <Nav aria-label='Кабинет' className={styles.menu}>
        <Link aria-current='page' href='/settings'>
          Настройки
        </Link>
        <Link href={links.security}>Пароль и вход</Link>
        <Link href={links.logout}>Выйти</Link>
      </Nav>
    </Box>
  )
}
