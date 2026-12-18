import type { ViewProps } from './interfaces/view.js'

import React              from 'react'

import { Button }         from '@serenity/ui/button'
import { Box }            from '@serenity/ui/layout'

import { choices }        from './styles.css.js'
import messages           from './locales/messages.js'
const options = [
  { value: '', label: messages.allResponsesSidebar },
  { value: 'new', label: messages.newResponsesSidebar },
  { value: 'candidate', label: messages.candidatesSidebar },
  { value: 'denied', label: messages.deniedSidebar },
]
export function Filters({
  intl,
  activeFilter = '',
  onFilterReplies,
}: Pick<ViewProps, 'activeFilter' | 'intl' | 'onFilterReplies'>) {
  return (
    <Box className={choices}>
      {options.map(({ value, label }) => (
        <Button
          key={value}
          type='button'
          aria-pressed={activeFilter === value}
          selected={activeFilter !== value}
          onClick={() => onFilterReplies?.(value)}
        >
          {intl.formatMessage(label)}
        </Button>
      ))}
    </Box>
  )
}
