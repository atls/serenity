import type { ReactNode } from 'react'

import { createElement }  from 'react'
import { Fragment }       from 'react'

interface ConditionProps {
  children?: ReactNode
  match: boolean
}

const Condition = ({ match, children }: ConditionProps) =>
  match ? createElement(Fragment, null, children) : null

export { Condition }
