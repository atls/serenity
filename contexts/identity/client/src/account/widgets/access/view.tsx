import type { ReactNode } from 'react'

import React              from 'react'

import { Signature }      from '@serenity/ui/brand'
import { Main }           from '@serenity/ui/layout'
import { Grid }           from '@serenity/ui/layout'
import { Link }           from '@serenity/ui/link'

import * as styles        from './styles.css.js'

export const AccessLayout = ({ children }: { children: ReactNode }) => (
  <Main display='grid' className={styles.screen}>
    <Link href='/auth/login' className={styles.logo}>
      <Signature />
    </Link>
    <Grid className={styles.content}>{children}</Grid>
  </Main>
)
