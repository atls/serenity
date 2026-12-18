import type { ViewProps } from './interfaces/view.js'

import React              from 'react'

import { Button }         from '@serenity/ui/button'
import { Textarea }       from '@serenity/ui/input'
import { Box }            from '@serenity/ui/layout'
import { Text }           from '@serenity/ui/text'

import { choices }        from './styles.css.js'
import { problem }        from './styles.css.js'
import messages           from './locales/messages.js'

export function Compose({
  intl,
  message,
  loading,
  errors,
  onChangeMessage,
  onSaveMessage,
}: Pick<
  ViewProps,
  | 'errors'
  | 'intl'
  | 'loading'
  | 'message'
  | 'onChangeMessage'
  | 'onSaveMessage'
>) {
  return (
    <Box className={choices} flexDirection='column'>
      {errors?.message && (
        <Text className={problem} role='alert'>
          {errors.message}
        </Text>
      )}
      <Textarea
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
