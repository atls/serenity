import type { InputHookProps } from './input-hook-props.js'

import { useAttach }           from './useAttach.js'
import { useOnChange }         from './useOnChange.js'
import { useOnKeyDown }        from './useOnKeyDown.js'

export const useHooks = (props: InputHookProps) => ({
  ...useOnKeyDown(props),
  ...useOnChange(props),
  ...useAttach(props),
})
