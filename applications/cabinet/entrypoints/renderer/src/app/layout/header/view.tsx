import type { Member }     from '@identity/client/account/settings'

import type { Navigation } from '../../navigation.js'

import { Avatar }          from '@serenity/ui/avatar'
import { Mark }            from '@serenity/ui/brand'
import { Header }          from '@serenity/ui/layout'
import { Nav }             from '@serenity/ui/layout'
import { Link }            from '@serenity/ui/link'
import { Text }            from '@serenity/ui/text'
import { ThemeSwitch }     from '@serenity/ui/theme-switch'

import * as styles         from './styles.css.js'

export function TopBar({ member, links }: { member: Member; links: Navigation }) {
  const firstName = member.profile?.personalInformation.firstName
  return (
    <Header className={styles.bar}>
      <Link href={links.site} aria-label='Serenity'>
        <Mark />
      </Link>
      <Nav className={styles.navigation} aria-label='Serenity'>
        <Link className={styles.destination} href={links.site}>
          Каталог услуг
        </Link>
        <Link className={styles.destination} href={links.specialists}>
          Специалисты
        </Link>
        <Link className={styles.destination} href={links.projects}>
          Заказы
        </Link>
      </Nav>
      <ThemeSwitch />
      <Link href='/settings' aria-label='Настройки профиля' className={styles.member}>
        <Avatar
          aria-hidden
          alt=''
          name={firstName}
          src={member.profile?.photo?.url ?? undefined}
          size={32}
        />
        <Text className={styles.name}>{firstName}</Text>
      </Link>
    </Header>
  )
}
