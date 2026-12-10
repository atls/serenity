import type { KeyboardEventHandler } from 'react'
import type { ReactNode }            from 'react'

import type { Attachment }           from '../parts/types.js'

export interface InputHookProps {
  attach?: Attachment
  addonBefore?: ReactNode
  addonAfter?: ReactNode
  onChange?: (value: string) => void
  onEnter?: () => void
  onKeyPress?: KeyboardEventHandler<HTMLInputElement>
}
