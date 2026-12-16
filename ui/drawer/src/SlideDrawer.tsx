import type { ReactNode }     from 'react'
import type { ColorProps }    from 'styled-system'
import type { LayoutProps }   from 'styled-system'
import type { PositionProps } from 'styled-system'

import styled                 from '@emotion/styled'
import { RemoveScroll }       from 'react-remove-scroll'
import { motion }             from 'framer-motion'
import { useEffect }          from 'react'
import { useState }           from 'react'
import { createPortal }       from 'react-dom'
import { compose }            from 'styled-system'
import { color }              from 'styled-system'
import { layout }             from 'styled-system'
import { position }           from 'styled-system'
import React                  from 'react'

const variants = {
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      default: {
        duration: 0.3,
      },
      opacity: {
        duration: 0.3,
      },
    },
  },
  hidden: (direction: string) => ({
    y: direction === 'top' ? '-100%' : '100%',
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: 'linear' as const,
    },
  }),
}

type DrawerStyleProps = LayoutProps & Omit<ColorProps, 'color' | 'opacity'> & PositionProps

const containerStyles = compose(position, layout, color)
const StyledContainer = styled(motion.div, {
  shouldForwardProp: (key) => !containerStyles.propNames?.includes(key),
})<DrawerStyleProps>(
  {
    backgroundColor: 'transparent',
    position: 'fixed',
    opacity: 0,
    display: 'flex',
    justifyContent: 'center',
    WebkitOverflowScrolling: 'touch',
    '@media (max-width: 640px)': {
      zIndex: 11,
    },
  },
  containerStyles
)

const defaultContainerProps: DrawerStyleProps = {
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
  overflowY: 'auto',
  bg: 'white',
}

interface SlideDrawerProps extends DrawerStyleProps {
  children?: ReactNode
  visible?: boolean
  lockScroll?: boolean
  direction?: string
}

export const SlideDrawer = ({
  children,
  visible = false,
  lockScroll = true,
  direction = 'top',
  ...props
}: SlideDrawerProps) => {
  const [present, setPresent] = useState(false)
  useEffect(() => {
    if (visible) setPresent(true)
  }, [visible])
  if (!present) return null
  return createPortal(
    <RemoveScroll forwardProps enabled={lockScroll && visible}>
      <StyledContainer
        initial='hidden'
        animate={visible ? 'visible' : 'hidden'}
        variants={variants}
        custom={direction}
        onAnimationComplete={(state) => {
          if (state === 'hidden' && !visible) setPresent(false)
        }}
        {...defaultContainerProps}
        {...props}
      >
        {children}
      </StyledContainer>
    </RemoveScroll>,
    document.body
  )
}
