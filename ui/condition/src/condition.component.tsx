import type { ReactNode } from 'react'

import { Fragment }       from 'react'
import { createElement }  from 'react'

type ConditionProps<T> =

    | {
        value: T | null | undefined
        children: (value: NonNullable<T>) => ReactNode
      }
    | { match: boolean; children?: ReactNode }
export function Condition<T>(props: ConditionProps<T>) {
  if ('value' in props) {
    const { value, children } = props
    if (value === undefined || value === null) return null
    return createElement(Fragment, null, children(value))
  }
  const { match, children } = props
  return match ? createElement(Fragment, null, children) : null
}
