import type { InputHookProps } from './input-hook-props.js'

import { useAttach }           from './useAttach.js'
import { useOnChange }         from './useOnChange.js'
import { useOnKeyPress }       from './useOnKeyPress.js'

export const useHooks = (props: InputHookProps) => ({
  ...useOnKeyPress(props),
  ...useOnChange(props),
  ...useAttach(props),
})
