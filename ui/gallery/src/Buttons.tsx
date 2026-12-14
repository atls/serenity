import styled from '@emotion/styled'

export const SlideButton = styled.div<{ disabled: boolean; direction: 'left' | 'right' }>(
  {
    position: 'absolute',
    top: 'calc(50% - 20px)',
    width: 40,
    height: 40,
    zIndex: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    '&:hover': {
      opacity: 0.8,
    },
  },
  ({ disabled, direction }) => ({
    ...(disabled && { display: 'none' }),
    [direction]: 0,
    '@media screen and (min-width: 40em)': { [direction]: '20px' },
  })
)

export const CloseButton = styled.div({
  position: 'absolute',
  right: 20,
  top: 20,
  width: 40,
  height: 40,
  zIndex: 10,
  display: 'flex',
  cursor: 'pointer',
  '&:hover': {
    opacity: 0.8,
  },
})
