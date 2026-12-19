import type { ActiveChat } from './model/interfaces.js'
import type { useChat }    from './hook/hook.js'

import { useIntl }         from 'react-intl'
import React               from 'react'

import { Button }          from '@serenity/ui/button'
import { Dialog }          from '@serenity/ui/dialog'
import { Box }             from '@serenity/ui/layout'
import { Text }            from '@serenity/ui/text'
import { Condition }       from '@ui/condition'
import { displayName }     from '@collaboration/client/specialist/name'
import { quiet }           from '@serenity/ui/button'

import { Thread }          from './thread.js'
import { launcher }        from './styles.css.js'
import { sheet }           from './styles.css.js'
import { bar }             from './styles.css.js'
import { contacts }        from './styles.css.js'
import messages            from './locales/messages.js'

type Props = Omit<ReturnType<typeof useChat>, 'onAddChat'> & {
  active?: ActiveChat
  owner: string
  onOpen: (chat?: ActiveChat) => void
  onClose: () => void
}
export function Chat({ active, owner, onOpen, onClose, discussions, ...data }: Props) {
  const intl = useIntl()
  const title = intl.formatMessage(messages.title)
  const unread = discussions.some((item) => item.messages.some((message) => !message.read))
  if (!active)
    return (
      <Button
        type='button'
        className={launcher}
        onClick={() => {
          onOpen()
        }}
      >
        {intl.formatMessage(unread ? messages.unread : messages.title)}
      </Button>
    )
  const current = discussions.find((item) => item.recipient.id === active.id)
  return (
    <Dialog label={active.name || title} onClose={onClose}>
      <Box flexDirection='column' className={sheet}>
        <Box className={bar}>
          <Condition match={Boolean(active.id)}>
            <Button
              type='button'
              appearance={quiet}
              onClick={() => {
                onOpen()
              }}
            >
              {title}
            </Button>
          </Condition>
          <Text>{active.name || title}</Text>
          <Button type='button' appearance={quiet} onClick={onClose}>
            {intl.formatMessage(messages.close)}
          </Button>
        </Box>
        <Condition match={!active.id}>
          <Box className={contacts} flexDirection='column'>
            {discussions.map(({ id, recipient, messages: history }) => {
              const name =
                displayName({
                  profile: recipient.profile,
                  interaction: recipient.member?.interaction,
                }) || intl.formatMessage(messages.participant)
              return (
                <Button
                  key={id}
                  type='button'
                  selected={!history.some((m) => !m.read)}
                  onClick={() => {
                    onOpen({ id: recipient.id, name, photo: recipient.profile.photo?.url })
                  }}
                >
                  {name}
                </Button>
              )
            })}
          </Box>
        </Condition>
        <Condition value={current}>
          {(item) => <Thread key={item.id} item={item} owner={owner} {...data} />}
        </Condition>
      </Box>
    </Dialog>
  )
}
