import type { ReactNode } from 'react'

export interface AccordionProps {
  title: string
  children?: ReactNode
  onChange?: (expanded: boolean) => void
}
