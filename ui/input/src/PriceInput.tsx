import React      from 'react'
import numberMask from 'text-mask-addons/dist/createNumberMask.js'

import { Input }  from './Input.js'

const createNumberMask = typeof numberMask === 'function' ? numberMask : numberMask.default
const mask = createNumberMask({
  prefix: '',
  suffix: ' ₽',
  thousandsSeparatorSymbol: ' ',
})

export const PriceInput = ({
  onChange,
  ...props
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'size'> & {
  size?: 'large' | 'medium' | 'normal'
  onChange?: (price: number) => void
}) => {
  const onChangeFormatted = (value: number | string) => {
    onChange?.(typeof value === 'string' ? Number(value.replace(/\s|₽/g, '')) : value)
  }

  return <Input mask={mask} onChange={onChangeFormatted} {...props} />
}
