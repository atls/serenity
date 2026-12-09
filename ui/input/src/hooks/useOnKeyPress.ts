import type { InputHookProps } from './input-hook-props.js'
export const useOnKeyPress = ({
  onEnter,
  onKeyPress,
}: Pick<InputHookProps, 'onEnter' | 'onKeyPress'>) => {
  if (!(onEnter || onKeyPress)) {
    return {}
  }

  return {
    onKeyPress: (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter' && onEnter) {
        onEnter()
      }

      if (onKeyPress) {
        onKeyPress(event)
      }
    },
  }
}
