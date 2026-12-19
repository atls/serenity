import type { ViewProps } from './interfaces/view.js'

import React              from 'react'

import { Button }         from '@serenity/ui/button'
import { Textarea }       from '@serenity/ui/input'
import { Box }            from '@serenity/ui/layout'
import { Text }           from '@serenity/ui/text'
import { Condition }      from '@ui/condition'

import { choices }        from './styles.css.js'
import { problem }        from './styles.css.js'
import messages           from './locales/messages.js'

export function Compose({
  intl,
  message,
  loading,
  replyFailed,
  onChangeMessage,
  onSaveMessage,
}: Pick<
  ViewProps,
  | 'intl'
  | 'loading'
  | 'message'
  | 'onChangeMessage'
  | 'onSaveMessage'
  | 'replyFailed'
>) {
  return (
    <Box className={choices} flexDirection='column'>
      <Condition match={Boolean(replyFailed)}>
        <Text className={problem} role='alert'>
          {intl.formatMessage(messages.replyFailed)}
        </Text>
      </Condition>
      <Textarea
        disabled={loading}
        rows={6}
        value={message ?? ''}
        placeholder={intl.formatMessage(messages.messagePlaceholder)}
        onChange={(event) => onChangeMessage?.(event.currentTarget.value)}
      />
      <Button
        type='button'
        disabled={loading}
        onClick={() => {
          onSaveMessage?.().catch(window.reportError)
        }}
      >
        {intl.formatMessage(messages.respondButton)}
      </Button>
    </Box>
  )
}
