import type { IconProps } from '../icons.interfaces.js'

import { useTheme }       from '@emotion/react'
import React              from 'react'
export const CloseIcon = (props: IconProps) => {
  const { color } = props
  const theme: {
    colors?: Readonly<Record<string, string>>
  } = useTheme()
  return (
    <svg width='1em' height='1em' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg' {...props}>
      <g stroke='none' strokeWidth={1} fill='none' fillRule='evenodd' transform='translate(-8, -8)'>
        <polygon
          fill={(color && theme.colors?.[color]) || color || '#FFFFFF'}
          fillRule='nonzero'
          points='31.6666667 10.6833333 29.3166667 8.33333333 20 17.65 10.6833333 8.33333333 8.33333333 10.6833333 17.65 20 8.33333333 29.3166667 10.6833333 31.6666667 20 22.35 29.3166667 31.6666667 31.6666667 29.3166667 22.35 20'
        />
        <polygon points='0 0 40 0 40 40 0 40' />
      </g>
    </svg>
  )
}
