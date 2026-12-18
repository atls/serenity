import type { ReactNode } from 'react'

import React              from 'react'

import { Button }         from './view.js'

export function Submit({ action, children }: { action: string; children: ReactNode }) {
  return (
    <form action={action} method='post'>
      <Button type='submit'>{children}</Button>
    </form>
  )
}
