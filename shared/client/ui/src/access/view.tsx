'use client'

import type { PropsWithChildren } from 'react'
import type { footerLinks }       from '@serenity/ui/footer'

import React                      from 'react'

import { Brand }                  from '@serenity/ui/brand'
import { Footer }                 from '@serenity/ui/footer'
import { Box }                    from '@serenity/ui/layout'
import { Header }                 from '@serenity/ui/layout'
import { Main }                   from '@serenity/ui/layout'
import { ThemeSwitch }            from '@serenity/ui/theme-switch'

import { frame }                  from './styles.css.js'
import { mast }                   from './styles.css.js'
import { content }                from './styles.css.js'
interface Options {
  name: string
  site: string
  logo?: string
  dark: boolean
  links: ReturnType<typeof footerLinks>
}
export function Access({ children, name, site, logo, dark, links }: PropsWithChildren<Options>) {
  return (
    <Box className={frame} display='flex' flexDirection='column'>
      <Header className={mast}>
        <Brand href={site} name={name} logo={logo} />
        <ThemeSwitch initialDark={dark} orbit />
      </Header>
      <Main className={content}>{children}</Main>
      <Footer links={links} />
    </Box>
  )
}
