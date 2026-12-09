import type { ReactNode } from 'react'

import styled             from '@emotion/styled'
import { RemoveScroll }   from 'react-remove-scroll'
import { motion }         from 'framer-motion'
import { createPortal }   from 'react-dom'
import React              from 'react'

const variants = {
  visible: { opacity: 1 },
  hidden: { opacity: 0 },
}

const StyledContainer = styled(motion.nav, { shouldForwardProp: (key) => key !== 'backdrop' })<{
  backdrop: string
}>(
  {
    width: '100%',
    height: '100%',
    position: 'fixed',
    display: 'flex',
    zIndex: 10,
    background: 'rgba(0, 0, 0, 0.8)',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflowY: 'scroll',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ({ backdrop }) => ({
    background: backdrop === 'small' ? 'rgba(0, 0, 0, 0.2)' : 'rgba(0, 0, 0, 0.8)',
  })
)

interface ModalProps {
  children?: ReactNode
  visible?: boolean
  onClose?: () => void
  opacity?: string
}

export const Modal = ({ children, visible = false, onClose, opacity = 'large' }: ModalProps) => {
  if (typeof window !== 'undefined') {
    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
      if (event.target === event.currentTarget) {
        onClose?.()
      }
    }

    if (visible) {
      return createPortal(
        <RemoveScroll forwardProps>
          <StyledContainer
            animate={visible ? 'visible' : 'hidden'}
            variants={variants}
            backdrop={opacity}
            onClick={handleClick}
          >
            {children}
          </StyledContainer>
        </RemoveScroll>,
        document.body
      )
    }
  }
  return null
}
