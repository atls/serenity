import type { SelectProps as RcSelectProps } from '@rc-component/select'
import type { ComponentType }                from 'react'
import type { ReactNode }                    from 'react'

import selectModule                          from '@rc-component/select'
import React                                 from 'react'

import { ArrowDownIcon }                     from '@ui/icons'

import { dropdownStyles }                    from './styles.js'
import { selectRoundedStyles }               from './styles.js'
import { selectStyles }                      from './styles.js'

type SelectValue = Array<number | string> | number | string

type SelectBinding = RcSelectProps<SelectValue>

// Node exposes the CommonJS namespace; webpack selects the package's ESM entry.
function resolveSelect(
  entry: ComponentType<SelectBinding> | { default: ComponentType<SelectBinding> }
) {
  return 'default' in entry ? entry.default : entry
}
const RcSelect = resolveSelect(selectModule)

interface SelectProps extends SelectBinding {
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
