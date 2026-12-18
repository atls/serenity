import type { PropsWithChildren } from 'react'
import type { ReactNode }         from 'react'

import React                      from 'react'

import { Box }                    from '@serenity/ui/layout'
import { Section }                from '@serenity/ui/layout'
import { columns }                from '@serenity/ui/layout'
export function Layout({ children, customer }: PropsWithChildren<{ customer: ReactNode }>) {
  return (
    <Section className={columns}>
      <Box flexDirection='column'>{children}</Box>
      {customer}
    </Section>
  )
}
