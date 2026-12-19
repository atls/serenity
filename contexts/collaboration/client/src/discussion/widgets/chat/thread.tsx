import type { Discussion } from './model/interfaces.js'
import type { useChat }    from './hook/hook.js'

import { useEffect }       from 'react'
import { useRef }          from 'react'
import { useIntl }         from 'react-intl'
import React               from 'react'

import { Button }          from '@serenity/ui/button'
import { Input }           from '@serenity/ui/input'
import { Box }             from '@serenity/ui/layout'
import { Text }            from '@serenity/ui/text'
import { Condition }       from '@ui/condition'

import { history }         from './styles.css.js'
import { bar }             from './styles.css.js'
import { mine }            from './styles.css.js'
import { theirs }          from './styles.css.js'
import labels              from './locales/messages.js'
type Props = Pick<
  ReturnType<typeof useChat>,
  'failed' | 'loading' | 'messages' | 'onChangeMessage' | 'onSave'
> & { item: Discussion }
export function Thread({ failed, item, messages, onSave, onChangeMessage, loading }: Props) {
  const intl = useIntl()
  const input = useRef<HTMLInputElement>(null)
  const ref = useRef<HTMLDivElement>(null)
  const { id } = item.recipient
  const value = messages[id] ?? ''
  const last = item.messages.at(-1)?.id
  useEffect(() => {
    const node = ref.current
    if (node) node.scrollTop = node.scrollHeight
  }, [last])
  return (
    <>
      <Box ref={ref} className={history} flexDirection='column' role='log'>
        {item.messages.map((message) => (
          <Box key={message.id} flexDirection='column' className={message.isMine ? mine : theirs}>
            <Text>{message.content}</Text>
            <Condition match={Boolean(message.sendDate)}>
              <Text>{message.sendDate ? intl.formatTime(message.sendDate) : null}</Text>
            </Condition>
          </Box>
        ))}
      </Box>
      <Condition match={failed?.recipientId === id && failed.message === value}>
        <Text role='alert'>{intl.formatMessage(labels.failed)}</Text>
      </Condition>
      <Box className={bar}>
        <Input
          ref={input}
          value={value}
          placeholder={intl.formatMessage(labels.inputPlaceholder)}
          onChange={(event) => {
            onChangeMessage(event.currentTarget.value, id)
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.nativeEvent.isComposing) onSave(id)
          }}
        />
        <Button
          type='button'
          disabled={loading || !value.trim()}
          onClick={() => {
            input.current?.focus()
            onSave(id)
          }}
        >
          {intl.formatMessage(labels.send)}
        </Button>
      </Box>
    </>
  )
}
