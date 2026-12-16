import type { Member }    from '@identity/client/account/settings'
import type { ReactNode } from 'react'

import type { links }     from '../session.js'

import { Mark }           from '@serenity/ui/brand'
import { ThemeSwitch }    from '@serenity/ui/theme-switch'

import * as styles        from './styles.css.js'

const editorTitles = { create: 'Создание проекта', edit: 'Редактирование проекта' }

export function CabinetLayout({
  children,
  member,
  links: nav,
  editor,
  portfolio,
  replies,
  orders,
}: {
  children: ReactNode
  member: Member
  links: ReturnType<typeof links>
  editor?: 'create' | 'edit'
  portfolio?: boolean
  replies?: 'active' | 'all' | 'completed'
  orders?: 'active' | 'all' | 'completed'
}) {
  const { firstName, lastName } = member.profile?.personalInformation ?? {}
  const photo = member.profile?.photo?.url
  const avatar = (
    <span
      aria-hidden
      className={styles.avatar}
      style={photo ? { backgroundImage: `url("${photo}")` } : undefined}
    >
      {!photo && firstName?.slice(0, 1)}
    </span>
  )
  return (
    <>
      <header className={styles.header}>
        <a href={nav.site} aria-label='Serenity'>
          <Mark />
        </a>
        <nav className={styles.site}>
          <a href={nav.site}>Каталог услуг</a>
          <a href={`${nav.site}/specialists`}>Специалисты</a>
          <a href={`${nav.site}/projects`}>Заказы</a>
        </nav>
        <ThemeSwitch />
        {member.profile?.type === 'specialist' && (
          <a className={styles.myProjects} href='/replies'>
            Мои отклики
          </a>
        )}
        {member.profile?.type === 'customer' && (
          <a href='/projects' className={styles.myProjects}>
            Мои проекты
          </a>
        )}
        {member.profile?.type === 'customer' && !editor && (
          <a className={styles.create} href='/projects/new'>
            Создать проект
          </a>
        )}
        <a className={styles.member} href='/settings' aria-label='Настройки профиля'>
          {avatar}
          <span>{firstName}</span>
        </a>
      </header>
      <main className={styles.container}>
        {!portfolio && !orders && !replies && (
          <h1 className={styles.heading}>{editor ? editorTitles[editor] : 'Настройки'}</h1>
        )}
        {editor || portfolio ? (
          children
        ) : (
          <div className={styles.grid}>
            <div className={styles.body}>{children}</div>
            <aside className={styles.panel}>
              <div className={styles.account}>
                {avatar}
                <div className={styles.body}>
                  <strong>
                    {firstName} {lastName}
                  </strong>
                  <div className={styles.role}>
                    {member.profile?.type === 'customer' ? 'Заказчик' : 'Исполнитель'}
                  </div>
                </div>
              </div>
              <nav className={styles.menu} aria-label='Кабинет'>
                {member.profile?.type === 'specialist' && (
                  <>
                    <a href='/replies' aria-current={replies === 'all' ? 'page' : undefined}>
                      Мои отклики
                    </a>
                    <a href='/portfolio'>Портфолио</a>
                  </>
                )}
                {member.profile?.type === 'customer' && (
                  <a aria-current={orders === 'all' ? 'page' : undefined} href='/projects'>
                    Мои проекты
                  </a>
                )}
                {(orders || replies) && (
                  <>
                    <a
                      aria-current={(orders ?? replies) === 'active' ? 'page' : undefined}
                      href={replies ? '/replies?status=active' : '/projects?status=active'}
                    >
                      В работе
                    </a>
                    <a
                      aria-current={(orders ?? replies) === 'completed' ? 'page' : undefined}
                      href={replies ? '/replies?status=completed' : '/projects?status=completed'}
                    >
                      Завершённые
                    </a>
                  </>
                )}
                <a aria-current={orders || replies ? undefined : 'page'} href='/settings'>
                  Настройки
                </a>
                <a href={nav.security}>Пароль и вход</a>
                <a href={nav.logout}>Выйти</a>
              </nav>
            </aside>
          </div>
        )}
      </main>
    </>
  )
}
