import { motion }       from 'framer-motion'
import type { ReactNode } from 'react'
import { useRef }       from 'react'
import { createPortal } from 'react-dom'
import React            from 'react'
import ScrollLock       from 'react-scrolllock'
import document         from 'global/document.js'

import styled           from '@emotion/styled'

const variants = {
  visible: { opacity: 1 },
  hidden: { opacity: 0 },
}

const StyledContainer = styled(motion.nav, { shouldForwardProp: (key) => key !== 'backdrop' })<{ backdrop: string }>(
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
  ({ backdrop }) => ({ background: backdrop === 'small' ? 'rgba(0, 0, 0, 0.2)' : 'rgba(0, 0, 0, 0.8)' })
)

interface ModalProps {
  children?: ReactNode
  visible?: boolean
  onClose?: () => void
  opacity?: string
}

export const Modal = ({ children, visible = false, onClose, opacity = 'large' }: ModalProps) => {
  const node = useRef(null)
  if (typeof window !== 'undefined') {
    const handleClick = (event) => {
      if (!(node.current && node.current.children[0].contains(event.target))) {
        onClose?.()
      }
    }

    if (visible) {
      return createPortal(
        <ScrollLock>
          <StyledContainer
            onClick={handleClick}
            animate={visible ? 'visible' : 'hidden'}
            variants={variants}
            backdrop={opacity}
            ref={node}
          >
            {children}
          </StyledContainer>
        </ScrollLock>,
        document.body
      )
    }
  }
  return null
}
