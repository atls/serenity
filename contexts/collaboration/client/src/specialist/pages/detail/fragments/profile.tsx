import type { PropsWithChildren } from 'react'

import React                      from 'react'

import { Section }                from '@serenity/ui/layout'

import { content }                from '../styles.css.js'
export function Profile({ children }: PropsWithChildren) {
  return (
    <Section flexDirection='column' className={content}>
      {children}
    </Section>
  )
}
