'use client'

import type { LinkProps }       from '@atls-ui-parts/link'

import { Link as HyperionLink } from '@atls-ui-parts/link'
import { linkShapes }           from '@atls-ui-parts/link'
import React                    from 'react'

import { appearance }           from './appearance.js'
import { link }                 from './styles.css.js'

const text = { typography: { font: 'inherit' } }

export const Link = ({ className, variant = 'inline', ...props }: LinkProps) => (
  <HyperionLink
    className={className ? `${link} ${className}` : link}
    variant={variant}
    shape={{ ...linkShapes[variant], text }}
    appearance={appearance}
    icon={false}
    prefetch={false}
    {...props}
  />
)
