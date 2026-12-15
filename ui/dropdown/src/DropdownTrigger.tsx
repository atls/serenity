import type { TriggerProps } from '@rc-component/trigger'
import type { ReactNode }    from 'react'

import styled                from '@emotion/styled'
import triggerModule         from '@rc-component/trigger'
import React                 from 'react'

function resolveTrigger(
  entry: React.ComponentType<TriggerProps> | { default: React.ComponentType<TriggerProps> }
) {
  return 'default' in entry ? entry.default : entry
}
const Trigger = resolveTrigger(triggerModule)

interface DropdownItemProps {
  menu?: ReactNode
  children?: ReactNode
}

const DropdownItemStyled = styled.div({
  display: 'flex',
  cursor: 'pointer',
  position: 'relative',
})

export const DropdownTrigger = ({ menu = null, children }: DropdownItemProps) => (
  <Trigger action={['click']} popup={menu} autoDestroy popupAlign={{ points: ['tr', 'br'] }}>
    <DropdownItemStyled>{children}</DropdownItemStyled>
  </Trigger>
)
