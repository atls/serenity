import type { ReactNode } from 'react'

import React              from 'react'

import { Button }         from '@ui/button'
import { Box }            from '@ui/layout'

export function Logout({ action, children }: { action: string; children: ReactNode }) {
  return (
    <Box as='form' action={action} method='post'>
      <Button type='submit' size='small'>
        {children}
      </Button>
    </Box>
  )
}
