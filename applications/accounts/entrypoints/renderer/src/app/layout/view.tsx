'use client'

import type { ReactNode } from 'react'

import { Signature }      from '@serenity/ui/brand'
import { Box }            from '@serenity/ui/layout'
import { Header }         from '@serenity/ui/layout'
import { Main }           from '@serenity/ui/layout'
import { Section }        from '@serenity/ui/layout'
import { ThemeSwitch }    from '@serenity/ui/theme-switch'

import * as styles        from './styles.css.js'

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <Main display='grid' className={styles.page}>
      <Header className={styles.header}>
        <Signature />
        <Box className={styles.theme}>
          <ThemeSwitch />
        </Box>
      </Header>
      <Section display='grid' className={styles.card}>
        {children}
      </Section>
    </Main>
  )
}
