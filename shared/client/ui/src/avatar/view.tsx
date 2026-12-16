'use client'

import type { AvatarProps }         from '@atls-ui-parts/avatar'
import type { CSSProperties }       from 'react'

import { Avatar as HyperionAvatar } from '@atls-ui-parts/avatar'
import { avatarShapes }             from '@atls-ui-parts/avatar'
import React                        from 'react'

import { appearance }               from './appearance.js'

type Props = Pick<AvatarProps, 'alt' | 'aria-hidden' | 'className' | 'src'> & {
  name?: string
  size: CSSProperties['width']
}

export function Avatar({ name, size, ...props }: Props) {
  const base = avatarShapes.xs
  const shape = {
    ...base,
    box: { ...base.box, size, borderWidth: 0 },
    fallback: { typography: { fontFamily: 'inherit', fontSize: 'inherit' } },
  }
  return (
    <HyperionAvatar
      {...props}
      appearance={appearance}
      shape={shape}
      fallback={name?.trim().slice(0, 1)}
    />
  )
}
