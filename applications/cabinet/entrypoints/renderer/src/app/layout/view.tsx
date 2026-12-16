import type { Member }     from '@identity/client/account/settings'
import type { ReactNode }  from 'react'

import type { Navigation } from '../navigation.js'

import { Box }             from '@serenity/ui/layout'
import { Grid }            from '@serenity/ui/layout'
import { Main }            from '@serenity/ui/layout'
import { Title }           from '@serenity/ui/text'

import * as styles         from './styles.css.js'
import { TopBar }          from './header/view.js'
import { Sidebar }         from './sidebar/view.js'
import { getIntl }         from '../intl.js'
import { messages }        from './locales/messages.js'

export function CabinetLayout({
  children,
  member,
  links,
}: {
  children: ReactNode
  member: Member
  links: Navigation
}) {
  const intl = getIntl()
  return (
    <>
      <TopBar member={member} links={links} />
      <Main display='block' className={styles.container}>
        <Title className={styles.heading}>{intl.formatMessage(messages.settings)}</Title>
        <Grid className={styles.grid}>
          <Box display='block' className={styles.body}>
            {children}
          </Box>
          <Sidebar member={member} links={links} />
        </Grid>
      </Main>
    </>
  )
}
