import type { ReactNode } from 'react'

import { Children }       from 'react'
import { createElement }  from 'react'

export const combinePureChildren = (children: ReactNode): Array<ReactNode> => {
  let isPrevChildPure: boolean = false
  const childList: Array<ReactNode> = []

  Children.forEach(children, (child) => {
    const isCurrentChildPure = typeof child === 'string' || typeof child === 'number'

    if (isPrevChildPure && isCurrentChildPure) {
      const lastIndex = childList.length - 1
      const lastChild = childList[lastIndex]
      if (typeof lastChild === 'string' || typeof lastChild === 'number') {
        childList[lastIndex] = `${lastChild} ${child}`
      }
    } else {
      childList.push(child)
    }

    isPrevChildPure = isCurrentChildPure
  })

  return childList
}

export const divideChildren = (
  children: ReactNode,
  Wrapper: React.ElementType<{ children?: ReactNode }>,
  props = {}
): Array<ReactNode> | ReactNode => {
  if (Children.count(children) > 1) {
    const combinedChildren = combinePureChildren(children)
    const count = combinedChildren.length

    return Children.map(combinedChildren, (child, index): ReactNode => {
      if (index < count - 1) {
        return createElement(Wrapper, props, child)
      }

      return child
    })
  }

  return children
}
