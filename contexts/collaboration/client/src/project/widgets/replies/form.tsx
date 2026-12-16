import type { useReplies } from './model/useReplies.js'

import { useEffect }       from 'react'
import { useState }        from 'react'
import { useIntl }         from 'react-intl'
import React               from 'react'

import { Button }          from '@serenity/ui/button'
import { Textarea }        from '@serenity/ui/input'

import { form }            from './styles.css.js'
import messages            from './locales/messages.js'

type FormProps = Partial<
  Pick<
    ReturnType<typeof useReplies>,
    'loading' | 'message' | 'onChangeMessage' | 'onSaveMessage' | 'submissionFailed'
  >
>

export const ReplyForm = ({
  message,
  loading,
  submissionFailed,
  onChangeMessage,
  onSaveMessage,
}: FormProps) => {
  const intl = useIntl()
  const [interactive, setInteractive] = useState(false)
  useEffect(() => {
    setInteractive(true)
  }, [])
  const disabled = !interactive || loading
  return (
    <form
      className={form}
      onSubmit={(event) => {
        event.preventDefault()
        if (disabled || !message?.trim()) return
        onSaveMessage?.().catch((error: unknown) => {
          window.reportError(error)
        })
      }}
    >
      <Textarea
        rows={6}
        disabled={disabled}
        value={message}
        placeholder={intl.formatMessage(messages.messagePlaceholder)}
        error={
          submissionFailed && (
            <span role='alert'>
              {intl.formatMessage({
                id: '@collaboration/project.reply.failed',
                defaultMessage:
                  'Не удалось отправить отклик. Проверьте заказ и попробуйте ещё раз.',
              })}
            </span>
          )
        }
        onChange={(event) => onChangeMessage?.(event.currentTarget.value)}
      />
      <Button type='submit' disabled={disabled || !message?.trim()}>
        {intl.formatMessage(messages.respondButton)}
      </Button>
    </form>
  )
}
