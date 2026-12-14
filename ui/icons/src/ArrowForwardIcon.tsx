import type { IconProps } from '../icons.interfaces.js'

import { useTheme }       from '@emotion/react'
import React              from 'react'
export const ArrowForwardIcon = (props: IconProps) => {
  const { color } = props
  const theme: {
    colors?: Readonly<Record<string, string>>
  } = useTheme()
  return (
    <svg
      width='1em'
      height='1em'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <mask
        id='ArrowForwardIcon'
        maskUnits='userSpaceOnUse'
        x={4}
        y={4}
        width={16}
        height={16}
        style={{
          maskType: 'alpha',
        }}
      >
        <path
          fillRule='evenodd'
          clipRule='evenodd'
          d='M10.5858 5.41425L12 4L20 12L12 20L10.5858 18.5858L16.1837 13H4V11H16.1837L10.5858 5.41425Z'
          fill='white'
        />
      </mask>
      <g mask='url(#ArrowForwardIcon)'>
        <rect
          x={-28}
          y={-28}
          width={80}
          height={80}
          fill={(color && theme.colors?.[color]) || color || '#999999'}
        />
      </g>
    </svg>
  )
}
