import type { ViewProps } from './interfaces/view.js'

import { useIntl }        from 'react-intl'
import React              from 'react'

import { Button }         from '@serenity/ui/button'
import { Dialog }         from '@serenity/ui/dialog'
import { Box }            from '@serenity/ui/layout'
import { Text }           from '@serenity/ui/text'
import { Condition }      from '@ui/condition'
import { panel }          from '@serenity/ui/layout'
import { heading }        from '@serenity/ui/layout'

import { choices }        from './styles.css.js'
import { problem }        from './styles.css.js'
import messages           from './locales/messages.js'

export function Selection({
  visible,
  selectionFailed,
  choosing,
  replyChooseData,
  closeChooseSpecialist,
  onChooseSpecialist,
}: ViewProps) {
  const intl = useIntl()
  if (!visible || !replyChooseData || !closeChooseSpecialist) return null
  const { firstName, lastName } = replyChooseData.personalInformation
  const title = intl.formatMessage(messages.selection)
  return (
    <Dialog label={title} onClose={closeChooseSpecialist}>
      <Box className={panel} flexDirection='column'>
        <Text className={heading}>{title}</Text>
        <Text>{[firstName, lastName].filter(Boolean).join(' ')}</Text>
        <Condition match={Boolean(selectionFailed)}>
          <Text role='alert' className={problem}>
            {intl.formatMessage(messages.selectionFailed)}
          </Text>
        </Condition>
        <Box className={choices}>
          <Button type='button' selected onClick={closeChooseSpecialist}>
            {intl.formatMessage(messages.cancel)}
          </Button>
          <Button type='button' disabled={choosing} onClick={onChooseSpecialist}>
            {intl.formatMessage(messages.assign)}
          </Button>
        </Box>
      </Box>
    </Dialog>
  )
}
