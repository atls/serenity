'use client'

import type { ReactNode } from 'react'

import { Signature }      from '@serenity/ui/brand'
import { ThemeSwitch }    from '@serenity/ui/theme-switch'

import * as styles        from './styles.css.js'

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Signature />
        <div className={styles.theme}>
          <ThemeSwitch />
        </div>
      </header>
      <section className={styles.card}>{children}</section>
    </main>
  )
}
