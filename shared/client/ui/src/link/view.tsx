import type { LinkProps }       from '@atls-ui-parts/link'

import { Link as HyperionLink } from '@atls-ui-parts/link'
import { linkShapes }           from '@atls-ui-parts/link'
import React                    from 'react'

import { appearance }           from './appearance.js'
import { control }              from './appearance.js'
import { link }                 from './styles.css.js'
import { controls }             from './styles.css.js'

const text = { typography: { font: 'inherit' } }

export const Link = ({
  className,
  action,
  variant = 'inline',
  ...props
}: LinkProps & {
  action?: keyof typeof controls
}) => (
  <HyperionLink
    className={[link, action && controls[action], className].filter(Boolean).join(' ')}
    variant={variant}
    shape={{ ...linkShapes[variant], text }}
    appearance={action ? control : appearance}
    icon={false}
    prefetch={false}
    {...props}
  />
)
