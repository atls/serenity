import type { InputHTMLAttributes } from 'react'

import { NumericFormat }            from 'react-number-format'
import React                        from 'react'

import { StyledInput }              from './parts/index.js'

export const PriceInput = ({
  onChange,
  size = 'normal',
  value,
  defaultValue,
  ...props
}: Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'defaultValue' | 'onChange' | 'size' | 'type' | 'value'
> & {
  size?: 'large' | 'medium' | 'normal'
  type?: 'tel' | 'text'
  value?: number | string
  defaultValue?: number | string
  onChange?: (price: number) => void
}) => (
  <NumericFormat
    {...props}
    customInput={StyledInput}
    size={size}
    value={value}
    defaultValue={defaultValue}
    valueIsNumericString={false}
    thousandSeparator=' '
    suffix=' ₽'
    decimalScale={0}
    allowNegative={false}
    allowLeadingZeros
    onValueChange={({ floatValue }, { event }) => {
      if (event) onChange?.(floatValue ?? 0)
    }}
  />
)
