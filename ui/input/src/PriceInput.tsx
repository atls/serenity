import React            from 'react'
import numberMask from 'text-mask-addons/dist/createNumberMask.js'

import { Input }        from './Input.js'

const createNumberMask = typeof numberMask === 'function' ? numberMask : numberMask.default
const mask = createNumberMask({
  prefix: '',
  suffix: ' ₽',
  thousandsSeparatorSymbol: ' ',
})

export const PriceInput = ({ onChange, ...props }: Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'size'> & { size?: 'normal' | 'medium' | 'large'; onChange?: (price: number) => void }) => {
  const onChangeFormatted = (value: string | number) => {
    onChange?.(typeof value === 'string' ? Number(value.replace(/\s|₽/g, '')) : value)
  }

  return <Input onChange={onChangeFormatted} mask={mask} {...props} />
}
