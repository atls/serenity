import type { ViewProps }   from './interfaces/view.js'
import type { Reply }       from './model/reply.js'
import type { ReplyAuthor } from './model/reply.js'

import React                from 'react'

import { Option }           from '@ui/select'
import { Select }           from '@ui/select'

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
  return (
    <Select
      rounded
      value={reply.status}
      optionLabelProp='label'
      disabled={['selected', 'performed', 'completed'].includes(status)}
      onChange={(value) => {
        if (typeof value === 'string')
          onChangeStatus?.(value, status, {
            photo: author.photo,
            personalInformation: author.personalInformation,
            id: reply.id,
          })
      }}
    >
      {options.map(({ value, label, action, hidden }) => (
        <Option
          key={value}
          className={hidden ? 'hidden' : undefined}
          value={value}
          label={intl.formatMessage(label)}
        >
          {intl.formatMessage(action ?? label)}
        </Option>
      ))}
    </Select>
  )
}
