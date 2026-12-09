import type { KeyboardEventHandler } from 'react'
import type { ReactNode }            from 'react'
import type { MaskedInputProps }     from 'react-text-mask'

import type { Attachment }           from '../parts/types.js'

export interface InputHookProps {
  attach?: Attachment
  addonBefore?: ReactNode
  addonAfter?: ReactNode
  mask?: MaskedInputProps['mask']
  onChange?: (value: string) => void
  onEnter?: () => void
  onKeyPress?: KeyboardEventHandler<HTMLInputElement>
}
