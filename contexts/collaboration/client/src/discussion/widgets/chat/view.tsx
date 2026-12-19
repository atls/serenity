import type { ActiveChat } from './model/interfaces.js'
import type { Discussion } from './model/interfaces.js'
import type { useChat }    from './hook/hook.js'

import { useRef }          from 'react'
import { useEffect }       from 'react'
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
  onOpen: (chat?: ActiveChat) => void
  onClose: () => void
}
const hasUnread = (item: Discussion) =>
  item.messages.some((message) => !message.isMine && !message.read)

export function Chat({ active, onOpen, onClose, discussions, ...data }: Props) {
  const intl = useIntl()
  const close = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (active && document.activeElement === document.body) close.current?.focus()
  }, [active])
  const title = intl.formatMessage(messages.title)
  const unread = discussions.some(hasUnread)
  const current = discussions.find((item) => item.recipient.id === active?.id)
  return (
    <>
      <Button
        type='button'
        className={launcher}
        onClick={() => {
          onOpen()
        }}
      >
        {intl.formatMessage(unread ? messages.unread : messages.title)}
      </Button>
      <Condition value={active}>
        {(selected) => (
          <Dialog label={selected.name || title} onClose={onClose}>
            <Box flexDirection='column' className={sheet}>
              <Box className={bar}>
                <Condition match={Boolean(selected.id)}>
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
                <Text>{selected.name || title}</Text>
                <Button ref={close} type='button' appearance={quiet} onClick={onClose}>
                  {intl.formatMessage(messages.close)}
                </Button>
              </Box>
              <Condition match={!selected.id}>
                <Box className={contacts} flexDirection='column'>
                  {discussions.map((item) => {
                    const { id, recipient } = item
                    const name =
                      displayName({
                        profile: recipient.profile,
                        interaction: recipient.member?.interaction,
                      }) || intl.formatMessage(messages.participant)
                    return (
                      <Button
                        key={id}
                        type='button'
                        selected={!hasUnread(item)}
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
                {(item) => <Thread key={item.recipient.id} item={item} {...data} />}
              </Condition>
            </Box>
          </Dialog>
        )}
      </Condition>
    </>
  )
}
