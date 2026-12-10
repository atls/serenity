import type { InputHookProps } from './input-hook-props.js'
export const useOnKeyDown = ({
  onEnter,
  onKeyDown,
}: Pick<InputHookProps, 'onEnter' | 'onKeyDown'>) => {
  if (!(onEnter || onKeyDown)) {
    return {}
  }

  return {
    onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter' && onEnter) {
        onEnter()
      }

      if (onKeyDown) {
        onKeyDown(event)
      }
    },
  }
}
