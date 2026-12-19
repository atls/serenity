import type { PropsWithChildren }    from 'react'
import type { KeyboardEventHandler } from 'react'
import type { TouchEventHandler }    from 'react'

import { createPortal }              from 'react-dom'
import React                         from 'react'

import { Box }                       from '@serenity/ui/layout'

import { useDialog }                 from './hook/hook.js'
import { overlay }                   from './styles.css.js'

interface Props {
  label: string
  onClose: () => void
  onKeyDown?: KeyboardEventHandler<HTMLDivElement>
  onTouchStart?: TouchEventHandler<HTMLDivElement>
  onTouchEnd?: TouchEventHandler<HTMLDivElement>
}
export function Dialog({
  label,
  onClose,
  children,
  onKeyDown,
  ...touch
}: PropsWithChildren<Props>) {
  const events = useDialog(onClose)
  return createPortal(
    <Box
      ref={events.ref}
      role='dialog'
      aria-modal='true'
      aria-label={label}
      className={overlay}
      {...touch}
      onKeyDown={(event) => {
        events.onKeyDown(event)
        if (!event.defaultPrevented) onKeyDown?.(event)
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {children}
    </Box>,
    document.body
  )
}
