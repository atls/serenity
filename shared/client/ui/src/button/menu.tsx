import { useIntl }  from 'react-intl'
import React        from 'react'

import { Text }     from '@serenity/ui/text'

import { Button }   from './view.js'
import { quiet }    from './appearance.js'
import { messages } from './locales/messages.js'
import { menu }     from './styles.css.js'

export function MenuToggle({
  active,
  onOpen,
  onClose,
}: {
  active: boolean
  onOpen?: () => void
  onClose: () => void
}) {
  const intl = useIntl()
  return (
    <Button
      type='button'
      shape={menu}
      appearance={quiet}
      aria-expanded={active}
      aria-label={intl.formatMessage(active ? messages.close : messages.open)}
      onClick={active ? onClose : onOpen}
    >
      <Text aria-hidden />
    </Button>
  )
}
