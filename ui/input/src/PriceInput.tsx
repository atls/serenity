import React            from 'react'
import numberMask from 'text-mask-addons/dist/createNumberMask.js'

import { Input }        from './Input.js'

const doNothing = (...args) => {
  // do nothing
}

const createNumberMask = typeof numberMask === 'function' ? numberMask : numberMask.default
const mask = createNumberMask({
  prefix: '',
  suffix: ' ₽',
  thousandsSeparatorSymbol: ' ',
})

export const PriceInput = ({ onChange = doNothing, ...props }) => {
  const onChangeFormatted = (value) => {
    onChange(typeof value === 'string' ? Number(value.replace(/\s|₽/g, '')) : value)
  }

  return <Input onChange={onChangeFormatted} mask={mask} {...props} />
}
