import type { SwipeEventData }         from 'react-swipeable'
import type { theme as serenityTheme } from '@ui/theme'

import styled                          from '@emotion/styled'
import { useEffect }                   from 'react'
import { useRef }                      from 'react'
import { useState }                    from 'react'
import { useSwipeable }                from 'react-swipeable'
import React                           from 'react'

import { ArrowBackwardIcon }           from '@ui/icons'
import { ArrowForwardIcon }            from '@ui/icons'
import { CloseIcon }                   from '@ui/icons'
import { Modal }                       from '@ui/modal'
import { contentWidth }                from '@ui/utils'
import { useWindowSize }               from '@ui/utils'

import { CloseButton }                 from './Buttons.js'
import { SlideButton }                 from './Buttons.js'

interface GalleryProps {
  transition: boolean
}

const Container = styled.div({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
  height: '100%',
})

const GalleryContainer = styled.div({
  maxWidth: 1200,
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  display: 'flex',
  position: 'relative',
  paddingTop: 20,
  paddingBottom: 20,
  boxSizing: 'border-box',
  alignItems: 'center',
  justifyContent: 'center',
  flexDirection: 'column',
  '@media screen and (min-width: 40em)': {
    padding: 40,
  },
})

const Screen = styled.div({
  display: 'flex',
  maxWidth: '100%',
  maxHeight: '100%',
})

const StyledGallery = styled.div<GalleryProps>(
  {
    position: 'relative',
    display: 'flex',
    flexDirection: 'row',
    height: 'auto',
  },
  ({ transition }) => (transition ? { transition: '0.3s' } : undefined)
)

const Image = styled.img({
  maxWidth: '100%',
  maxHeight: '100%',
  pointerEvents: 'none',
})

const ImageContainer = styled.div({
  height: '100%',
  width: 'calc(100vw - 80px)',
  marginLeft: 40,
  marginRight: 40,
  boxSizing: 'border-box',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '@media screen and (min-width: 40em)': {
    width: 'calc(100vw - 220px)',
    maxWidth: 980,
    marginLeft: 70,
    marginRight: 70,
  },
})

const Name = styled.span(({ theme }) => ({
  fontFamily: (theme as typeof serenityTheme).fonts.primary,
  fontSize: (theme as typeof serenityTheme).fontSizes.regular,
  fontWeight: (theme as typeof serenityTheme).fontWeights.medium,
  lineHeight: (theme as typeof serenityTheme).lineHeights.extra,
  color: (theme as typeof serenityTheme).colors.white,
  marginBottom: 20,
  paddingRight: 20,
  paddingLeft: 20,
  textAlign: 'center' as const,
  '@media screen and (min-width: 40em)': {
    marginBottom: 40,
    paddingRight: 40,
    paddingLeft: 40,
  },
}))

interface GalleryContentProps {
  images: ReadonlyArray<{ id: number | string; url: string }>
  name?: string
  onClose: () => void
}

export const BaseGallery = ({ images, name = '', onClose }: GalleryContentProps) => {
  const [enableTransition, setEnableTransition] = useState(true)
  const [innerWidth, setInnerWidth] = useState(0)
  const [fullWidth, setFullWidth] = useState(0)
  const [buttonLeftDisabled, setButtonLeftDisabled] = useState(true)
  const [buttonRightDisabled, setButtonRightDisabled] = useState(images.length <= 1)
  const [left, setLeft] = useState(0)
  const containerNode = useRef<HTMLDivElement>(null)
  const screenNode = useRef<HTMLDivElement>(null)
  const { innerWidth: widthWindow } = useWindowSize()

  const setWidth = () => {
    if (!containerNode.current || !screenNode.current) return
    setInnerWidth(contentWidth(containerNode.current))
    setFullWidth(contentWidth(screenNode.current))
  }

  useEffect(() => {
    setWidth()
  })

  useEffect(() => {
    window.addEventListener('resize', setWidth)
    return () => {
      window.removeEventListener('resize', setWidth)
    }
  }, [])

  const swiping = (data: SwipeEventData) => {
    if (innerWidth >= fullWidth) {
      return
    }
    const movement = 'movementX' in data.event ? data.event.movementX : data.deltaX
    const newLeft = movement * 2 + left

    if (newLeft >= -5) {
      setButtonLeftDisabled(true)
    } else {
      setButtonLeftDisabled(false)
    }

    if (fullWidth <= innerWidth - newLeft + 5) {
      setButtonRightDisabled(true)
    } else {
      setButtonRightDisabled(false)
    }

    if (newLeft >= 2 || fullWidth <= innerWidth - newLeft - 2) return

    setLeft(newLeft)
    setEnableTransition(false)
  }

  const handleClick = (direction: 'left' | 'right') => {
    setEnableTransition(true)
    let newLeft = 0
    if (direction === 'left') {
      if (left % innerWidth === 0) {
        newLeft = left + innerWidth
      } else {
        newLeft = left + Math.abs(left % innerWidth)
      }
    }
    if (direction === 'right') {
      if (left % innerWidth === 0) {
        newLeft = left - innerWidth
      } else {
        newLeft = left - (innerWidth - Math.abs(left % innerWidth))
      }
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
      if ((widthWindow ?? 0) < 640) {
        swiping(data)
      }
    },
    preventDefaultTouchmoveEvent: true,
    trackMouse: true,
    trackTouch: true,
    delta: 15,
  })

  return (
    <Container>
      <GalleryContainer>
        <SlideButton
          disabled={buttonLeftDisabled}
          direction='left'
          onClick={() => {
            handleClick('left')
          }}
        >
          <ArrowBackwardIcon width={24} height={24} color='#FFF' />
        </SlideButton>
        <Screen ref={containerNode}>
          <StyledGallery
            {...handlers}
            ref={screenNode}
            style={{ left }}
            transition={enableTransition}
          >
            {images.map((image) => (
              <ImageContainer key={image.id}>
                <Image src={image.url} />
              </ImageContainer>
            ))}
          </StyledGallery>
        </Screen>
        <SlideButton
          disabled={buttonRightDisabled}
          direction='right'
          onClick={() => {
            handleClick('right')
          }}
        >
          <ArrowForwardIcon width={24} height={24} color='#FFF' />
        </SlideButton>
        <CloseButton onClick={onClose}>
          <CloseIcon width={24} height={24} />
        </CloseButton>
      </GalleryContainer>
      {name && <Name>{name}</Name>}
    </Container>
  )
}

export const Gallery = ({
  images,
  name,
  visible,
  onClose,
}: GalleryContentProps & { visible: boolean }) => (
  <Modal visible={visible} onClose={onClose}>
    <BaseGallery images={images} name={name} onClose={onClose} />
  </Modal>
)
