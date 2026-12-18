import type { ReactNode } from 'react'

import React              from 'react'

import { Button }         from '@serenity/ui/button'

export function Logout({ action, children }: { action: string; children: ReactNode }) {
  return (
    <form action={action} method='post'>
      <Button type='submit'>{children}</Button>
    </form>
  )
}
