import type { ReactNode } from 'react'

import React              from 'react'

import { Signature }      from '@serenity/ui/brand'

import * as styles        from './styles.css.js'

export const AccessLayout = ({ children }: { children: ReactNode }) => (
  <main className={styles.screen}>
    <a href='/auth/login' className={styles.logo}>
      <Signature />
    </a>
    <div className={styles.content}>{children}</div>
  </main>
)
