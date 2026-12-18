import React        from 'react'

import { Box }      from '@serenity/ui/layout'

import { portrait } from './styles.css.js'
export function Portrait({ name, url, size = 48 }: { name: string; url?: string; size?: number }) {
  return (
    <Box
      className={portrait}
      aria-hidden
      style={{
        width: size,
        height: size,
        backgroundImage: url ? `url(${JSON.stringify(url)})` : undefined,
      }}
    >
      {url ? null : name.slice(0, 1)}
    </Box>
  )
}
