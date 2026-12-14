import type { InputHookProps } from './input-hook-props.js'
export const useOnChange = ({ onChange }: Pick<InputHookProps, 'onChange'>) => {
  if (!onChange) {
    return {}
  }

  return {
    onChange: ({ target }: React.ChangeEvent<HTMLInputElement>) => {
      onChange(target.value)
    },
  }
}
