import type { ReactNode }    from 'react'
import type { EventData }    from 'react-swipeable'

import styled                from '@emotion/styled'
import { Children }          from 'react'
import { useCallback }       from 'react'
import { useEffect }         from 'react'
import { useRef }            from 'react'
import { useState }          from 'react'
import { useSwipeable }      from 'react-swipeable'
import { layout }            from 'styled-system'
import React                 from 'react'

import { ArrowBackwardIcon } from '@ui/icons'
import { ArrowForwardIcon }  from '@ui/icons'
import { contentWidth }      from '@ui/utils'
import { widthWithMargin }   from '@ui/utils'

import { SlideButton }       from './SlideButton.js'

const StyledCarousel = styled.div<{ transition: boolean }>(
  {
    position: 'relative',
    display: 'flex',
    flexDirection: 'row',
    height: 'auto',
    '&:focus': {
      pointerEvents: 'none',
    },
  },
  ({ transition }) => transition && { transition: '0.3s' }
)

const Container = styled.div<{ show: boolean }>(({ show }) => ({
  width: '100%',
  display: show ? 'flex' : 'none',
  position: 'relative',
}))

const Screen = styled.div(
  {
    display: 'flex',
  },
  layout
)

interface CarouselProps {
  children?: ReactNode
  disableButton?: boolean
}

export const Carousel = ({ children, disableButton = false }: CarouselProps) => {
  const [enableTransition, setEnableTransition] = useState(true)
  const [innerWidth, setInnerWidth] = useState(0)
  const [fullWidth, setFullWidth] = useState(0)
  const [childWidth, setChildWidth] = useState<Array<number>>([])
  const [buttonLeftDisabled, setButtonLeftDisabled] = useState(true)
  const [buttonRightDisabled, setButtonRightDisabled] = useState(false)
  const [left, setLeft] = useState(0)
  const containerNode = useRef<HTMLDivElement>(null)
  const screenNode = useRef<HTMLDivElement>(null)

  const setWidth = useCallback(() => {
    if (!containerNode.current || !screenNode.current) return
    setInnerWidth(contentWidth(containerNode.current))
    setChildWidth(Array.from(screenNode.current.children, widthWithMargin))
    if (!disableButton && innerWidth === fullWidth) {
      setButtonRightDisabled(true)
    }
    if (!disableButton && innerWidth !== fullWidth) {
      setButtonRightDisabled(false)
    }
  }, [disableButton, innerWidth, fullWidth])

  useEffect(() => {
    if (screenNode.current) setFullWidth(contentWidth(screenNode.current))
  }, [])

  useEffect(() => {
    const timer = setTimeout(setWidth, 100)
    return () => {
      clearTimeout(timer)
    }
  }, [fullWidth, setWidth])

  useEffect(() => {
    if (!disableButton) {
      window.addEventListener('resize', setWidth)
      return () => {
        window.removeEventListener('resize', setWidth)
      }
    }
    return undefined
  }, [disableButton, setWidth])

  const swiping = ({ event }: EventData) => {
    if (innerWidth >= fullWidth || !('movementX' in event)) {
      return
    }
    const newLeft = event.movementX * 2 + left

    if (!disableButton) {
      if (newLeft >= -10) {
        setButtonLeftDisabled(true)
      } else {
        setButtonLeftDisabled(false)
      }

      if (fullWidth <= innerWidth - newLeft + 10) {
        setButtonRightDisabled(true)
      } else {
        setButtonRightDisabled(false)
      }
    }

    if (newLeft >= 2 || fullWidth <= innerWidth - newLeft - 2) return

    setLeft(newLeft)
    setEnableTransition(false)
  }

  const handleClick = (direction: string) => {
    let activeSlide = 0
    let activeLeft = 0
    for (;;) {
      if (left >= activeLeft && direction === 'left') break
      if (left > activeLeft && direction === 'right') break
      if (activeSlide > 100) break
      activeLeft -= childWidth[activeSlide]
      activeSlide += 1
    }
    setEnableTransition(true)
    let newLeft = 0
    if (direction === 'left') {
      childWidth.forEach((item, index) => {
        if (activeSlide - 1 > index) {
          newLeft -= item
        }
      })
    }
    if (direction === 'right') {
      childWidth.forEach((item, index) => {
        if (activeSlide > index) {
          newLeft -= item
        }
      })
    }

    if (newLeft >= 0) {
      setButtonLeftDisabled(true)
      setButtonRightDisabled(false)
      setLeft(0)
      return
    }
    if (innerWidth - newLeft >= fullWidth) {
      setButtonRightDisabled(true)
      setButtonLeftDisabled(false)
      setLeft(innerWidth - fullWidth)
      return
    }

    setButtonRightDisabled(false)
    setButtonLeftDisabled(false)
    setLeft(newLeft)
  }

  const handlers = useSwipeable({
    onSwiping: (data) => {
      swiping(data)
    },
    preventDefaultTouchmoveEvent: true,
    trackMouse: true,
    trackTouch: true,
    delta: 15,
  })

  return (
    <Container show={Children.count(children) !== 0}>
      <SlideButton
        disabled={disableButton || buttonLeftDisabled}
        direction='left'
        onClick={() => {
          handleClick('left')
        }}
      >
        <ArrowBackwardIcon width={24} height={24} />
      </SlideButton>
      <Screen ref={containerNode} maxWidth='100%'>
        <StyledCarousel
          {...handlers}
          ref={screenNode}
          style={{ left }}
          transition={enableTransition}
        >
          {children}
        </StyledCarousel>
      </Screen>
      <SlideButton
        disabled={disableButton || buttonRightDisabled}
        direction='right'
        onClick={() => {
          handleClick('right')
        }}
      >
        <ArrowForwardIcon width={24} height={24} />
      </SlideButton>
    </Container>
  )
}
