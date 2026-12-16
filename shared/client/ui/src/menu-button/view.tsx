import React      from 'react'

import { Button } from '../button/index.js'
import { bars }   from './styles.css.js'
import { square } from './styles.css.js'

interface Props {
  expanded: boolean
  label: string
  onClick: () => void
}

export const MenuButton = ({ expanded, label, onClick }: Props) => (
  <Button selected shape={square} aria-expanded={expanded} aria-label={label} onClick={onClick}>
    <span aria-hidden='true' className={bars} />
  </Button>
)
