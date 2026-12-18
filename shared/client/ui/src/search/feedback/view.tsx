import type { ReactElement } from 'react'

import { useIntl }           from 'react-intl'
import React                 from 'react'

import { Button }            from '@serenity/ui/button'
import { Box }               from '@serenity/ui/layout'
import { Text }              from '@serenity/ui/text'
import { Condition }         from '@ui/condition'

import { messages }          from './locales/messages.js'
import { container }         from './styles.css.js'
import { heading }           from './styles.css.js'
import { failure }           from './styles.css.js'
import { wave }              from './wave.css.js'

interface Props {
  loading: boolean
  failed: boolean
  empty: boolean
  onRetry: () => void
  onReset?: () => void
  children: ReactElement
}

export function Feedback({ loading, failed, empty, onRetry, onReset, children }: Props) {
  const intl = useIntl()
  if (loading)
    return (
      <Box role='status' className={container} flexDirection='column'>
        <Box aria-hidden className={wave} />
        <Text>{intl.formatMessage(messages.loading)}</Text>
      </Box>
    )
  if (failed)
    return (
      <Box role='alert' className={container} flexDirection='column'>
        <Text className={failure}>{intl.formatMessage(messages.error)}</Text>
        <Button type='button' selected onClick={onRetry}>
          {intl.formatMessage(messages.retry)}
        </Button>
      </Box>
    )
  if (!empty) return children
  return (
    <Box role='status' className={container} flexDirection='column'>
      <Text className={heading}>{intl.formatMessage(messages.empty)}</Text>
      <Text>{intl.formatMessage(messages.hint)}</Text>
      <Condition match={Boolean(onReset)}>
        <Button type='button' selected onClick={onReset}>
          {intl.formatMessage(messages.reset)}
        </Button>
      </Condition>
    </Box>
  )
}
