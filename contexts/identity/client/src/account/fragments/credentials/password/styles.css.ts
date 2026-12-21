import { style }      from '@vanilla-extract/css'

import { spacing }    from '@serenity/theme/tokens'
import { typography } from '@serenity/theme/tokens'

export const wrapper = style({ position: 'relative', width: '100%' })
export const recover = style({
  position: 'absolute',
  right: spacing.g20,
  top: '50%',
  transform: 'translateY(-50%)',
  whiteSpace: 'nowrap',
  ...typography.control.link,
  textDecoration: 'underline',
})
