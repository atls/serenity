import type { ViewProps }   from './interfaces/view.js'
import type { Reply }       from './model/reply.js'
import type { ReplyAuthor } from './model/reply.js'

import React                from 'react'

import { Button }           from '@serenity/ui/button'
import { Box }              from '@serenity/ui/layout'
import { Text }             from '@serenity/ui/text'

import { choices }          from './styles.css.js'
import messages             from './locales/messages.js'
const options = [
  { value: 'new', label: messages.newRequest, hidden: true },
  { value: 'rejected', label: messages.denied, hidden: true },
  { value: 'candidate', label: messages.candidate },
  { value: 'chosen', label: messages.chosen, action: messages.choose },
  { value: 'denied', label: messages.denied, action: messages.deny },
]
export function Status({
  intl,
  reply,
  author,
  status = '',
  onChangeStatus,
}: Pick<ViewProps, 'intl' | 'onChangeStatus' | 'status'> & { reply: Reply; author: ReplyAuthor }) {
  const current = options.find((option) => option.value === reply.status)
  if (status !== 'published' || reply.status === 'rejected')
    return current ? <Text>{intl.formatMessage(current.label)}</Text> : null
  return (
    <Box className={choices}>
      {options
        .filter((option) => !option.hidden)
        .map((option) => (
          <Button
            key={option.value}
            type='button'
            selected={reply.status !== option.value}
            disabled={reply.status === option.value}
            onClick={() => onChangeStatus?.(option.value, status, { ...author, id: reply.id })}
          >
            {intl.formatMessage(
              reply.status === option.value ? option.label : (option.action ?? option.label)
            )}
          </Button>
        ))}
    </Box>
  )
}
