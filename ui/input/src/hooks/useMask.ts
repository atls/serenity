import type { InputHookProps } from './input-hook-props.js'

import MaskedTextInput         from 'react-text-mask'

export const useMask = ({ mask }: Pick<InputHookProps, 'mask'>) => {
  if (!mask) {
    return {}
  }

  return {
    as: MaskedTextInput,
  }
}
