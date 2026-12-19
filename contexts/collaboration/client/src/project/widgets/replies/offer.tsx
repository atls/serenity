import type { ViewProps } from './interfaces/view.js'

import React              from 'react'

import { Button }         from '@serenity/ui/button'
import { Box }            from '@serenity/ui/layout'
import { Text }           from '@serenity/ui/text'
import { panel }          from '@serenity/ui/layout'

import { choices }        from './styles.css.js'
import messages           from './locales/messages.js'

export function Offer({
  intl,
  ownerName,
  onAcceptProject,
  onRejectProject,
}: Pick<ViewProps, 'intl' | 'onAcceptProject' | 'onRejectProject' | 'ownerName'>) {
  return (
    <Box className={panel} flexDirection='column'>
      <Text>
        {[ownerName?.firstName, ownerName?.lastName].filter(Boolean).join(' ')}
        {intl.formatMessage(messages.projectOffer)}
      </Text>
      <Box className={choices}>
        <Button
          type='button'
          selected
          onClick={() => {
            onRejectProject?.().catch(window.reportError)
          }}
        >
          {intl.formatMessage(messages.projectReject)}
        </Button>
        <Button
          type='button'
          onClick={() => {
            onAcceptProject?.().catch(window.reportError)
          }}
        >
          {intl.formatMessage(messages.projectAccept)}
        </Button>
      </Box>
    </Box>
  )
}
