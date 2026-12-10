import type { createNumberMask as createNumberMaskType } from 'text-mask-addons'

import React                                             from 'react'
import numberMask                                        from 'text-mask-addons/dist/createNumberMask.js'

import { Input }                                         from './Input.js'

const maskModule: unknown = numberMask
const createNumberMask =
  typeof maskModule === 'object' && maskModule !== null && 'default' in maskModule
    ? maskModule.default
    : maskModule

if (typeof createNumberMask !== 'function') {
  throw new TypeError('Expected createNumberMask from text-mask-addons')
}
const mask = (createNumberMask as typeof createNumberMaskType)({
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
