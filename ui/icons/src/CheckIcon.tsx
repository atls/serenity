import type { IconProps } from '../icons.interfaces.js'

import { useTheme }       from '@emotion/react'
import React              from 'react'
export const CheckIcon = (props: IconProps) => {
  const { color } = props
  const theme: {
    colors?: Readonly<Record<string, string>>
  } = useTheme()
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width='1em'
      height='1em'
      viewBox='0 0 24 24'
      fill='none'
      stroke={(color && theme.colors?.[color]) || color || '#000000'}
      strokeWidth={2}
      strokeLinecap='butt'
      strokeLinejoin='miter'
      {...props}
    >
      <polyline points='20 6 9 17 4 12' />
    </svg>
  )
}
