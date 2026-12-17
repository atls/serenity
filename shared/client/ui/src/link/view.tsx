'use client'

import type { LinkProps }       from '@atls-ui-parts/link'

import { Link as HyperionLink } from '@atls-ui-parts/link'
import { linkShapes }           from '@atls-ui-parts/link'
import React                    from 'react'

import { appearance }           from './appearance.js'
import { link }                 from './styles.css.js'

const shape = { ...linkShapes.inline, text: { typography: { font: 'inherit' } } }

export const Link = ({ className, ...props }: LinkProps) => (
  <HyperionLink
    className={className ? `${link} ${className}` : link}
    variant='inline'
    shape={shape}
    appearance={appearance}
    prefetch={false}
    {...props}
  />
)
