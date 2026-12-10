import type { Theme }                  from '@emotion/react'
import type { ReactNode }              from 'react'
import type { theme as serenityTheme } from '@ui/theme'

import styled                          from '@emotion/styled'
import { Children }                    from 'react'
import { cloneElement }                from 'react'
import { flexbox }                     from 'styled-system'
import { switchProp }                  from 'styled-tools'
import React                           from 'react'

const base = ({ theme }: { theme: Theme }) => ({
  display: 'flex',
  flexDirection: 'row' as const,
  width: '100%',
  border: (theme as typeof serenityTheme).borders.white,
  borderRadius: (theme as typeof serenityTheme).radii.extra,
})

const colors = switchProp('color', ({ theme }: { theme: Theme }) => ({
  stormdust: {
    background: (theme as typeof serenityTheme).colors.stormdust,
  },
  transparent: {
    background: 'transparent',
  },
}))

const StyledSwitchButton = styled.div(base, colors)

const SwitchButtonItem = styled.div(flexbox)

interface ChoiceProps {
  value: string
  fill?: boolean
  bg?: string | null
  border?: string | null
  color?: string
  onClick?: () => void
}

const cloneChild = (
  child: ReactNode,
  value: string,
  onChange?: (value: string) => void
): ReactNode => {
  if (!React.isValidElement<ChoiceProps>(child)) return child
  const active = child.props.value === value

  const props = {
    fill: true,
    bg: active ? null : 'transparent',
    border: active ? null : 'none',
    color: active ? 'white' : 'stormdust',
    onClick: () => onChange?.(child.props.value),
  }

  return cloneElement(child, props)
}

interface SwitchButtonProps {
  children?: ReactNode
  color?: string
  value: string
  onChange?: (value: string) => void
}

const SwitchButton = ({ children, color = 'stormdust', value, onChange }: SwitchButtonProps) => {
  const width = `${100 / Children.count(children)}%`

  return (
    <StyledSwitchButton color={color}>
      {Children.map(children, (child) => (
        <SwitchButtonItem flexBasis={width}>{cloneChild(child, value, onChange)}</SwitchButtonItem>
      ))}
    </StyledSwitchButton>
  )
}

export { SwitchButton }
