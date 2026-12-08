import type { ComponentType } from 'react'
import type { SelectProps as RcSelectProps } from '@rc-component/select'
import selectModule from '@rc-component/select'
import type { ReactNode }      from 'react'
import React                   from 'react'

import { ArrowDownIcon }       from '@ui/icons'

import { dropdownStyles }      from './styles.js'
import { selectRoundedStyles } from './styles.js'
import { selectStyles }        from './styles.js'

// Node exposes the CommonJS namespace; webpack selects the package's ESM entry.
function resolveSelect(entry: ComponentType<RcSelectProps> | { default: ComponentType<RcSelectProps> }) {
  return 'default' in entry ? entry.default : entry
}
const RcSelect = resolveSelect(selectModule)

interface SelectProps {
  [key: string]: any
  children?: ReactNode
  invalid?: boolean
  multiple?: boolean
  rounded?: boolean
}

export const Select = ({
  children,
  invalid = false,
  multiple = false,
  rounded = false,
  ...props
}: SelectProps) => (
  <RcSelect
    className={`${selectStyles} ${rounded ? selectRoundedStyles : ''}`}
    popupClassName={dropdownStyles}
    showSearch={false}
    mode={multiple ? 'multiple' : undefined}
    suffix={<ArrowDownIcon color='#999999' width={8} height={8} />}
    style={invalid ? { borderColor: 'rgb(236,27,52)' } : {}}
    {...props}
  >
    {children}
  </RcSelect>
)
