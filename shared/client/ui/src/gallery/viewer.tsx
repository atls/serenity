import { createPortal }   from 'react-dom'
import { useIntl }        from 'react-intl'
import React              from 'react'

import { Button }         from '@serenity/ui/button'
import { Box }            from '@serenity/ui/layout'
import { Text }           from '@serenity/ui/text'
import { Condition }      from '@ui/condition'
import { ArrowLeftIcon }  from '@ui/icons'
import { ArrowRightIcon } from '@ui/icons'
import { CloseIcon }      from '@ui/icons'

import { useViewer }      from './hook/hook.js'
import { messages }       from './locales/messages.js'
import { overlay }        from './styles.css.js'
import { control }        from './styles.css.js'
import { toolbar }        from './styles.css.js'
import { caption }        from './styles.css.js'
import { photo }          from './styles.css.js'
import { close }          from './styles.css.js'

interface Props {
  name: string
  url: string
  index: number
  total: number
  onMove: (step: number) => void
  onClose: () => void
}
export function Viewer({ name, url, index, total, onMove, onClose }: Props) {
  const intl = useIntl()
  const events = useViewer(onMove, onClose)
  return createPortal(
    <Box
      {...events}
      role='dialog'
      aria-modal='true'
      aria-label={name}
      className={overlay}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <Button
        type='button'
        shape={close}
        aria-label={intl.formatMessage(messages.close)}
        onClick={onClose}
      >
        <CloseIcon aria-hidden color='currentColor' />
      </Button>
      <Box
        className={photo}
        role='img'
        aria-label={name}
        style={{ backgroundImage: `url(${JSON.stringify(url)})` }}
      />
      <Box className={toolbar}>
        <Condition match={total > 1}>
          <Button
            type='button'
            shape={control}
            aria-label={intl.formatMessage(messages.previous)}
            onClick={() => {
              onMove(-1)
            }}
          >
            <ArrowLeftIcon aria-hidden color='currentColor' />
          </Button>
        </Condition>
        <Text role='status' className={caption}>
          {intl.formatMessage(messages.position, { name, index: index + 1, total })}
        </Text>
        <Condition match={total > 1}>
          <Button
            type='button'
            shape={control}
            aria-label={intl.formatMessage(messages.next)}
            onClick={() => {
              onMove(1)
            }}
          >
            <ArrowRightIcon aria-hidden color='currentColor' />
          </Button>
        </Condition>
      </Box>
    </Box>,
    document.body
  )
}
