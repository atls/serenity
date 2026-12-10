import type { ReactNode }    from 'react'

import { Component }         from 'react'
import { motion }            from 'framer-motion'
import { createPortal }      from 'react-dom'
/* eslint-disable react/static-property-placement */
/* eslint-disable react/state-in-constructor */
import React                 from 'react'
import styled                from '@emotion/styled'
import { RemoveScroll }      from 'react-remove-scroll'

import { isClientSide }      from './helpers.js'
import { isDirectionBottom } from './helpers.js'
import { isDirectionLeft }   from './helpers.js'
import { isDirectionRight }  from './helpers.js'
import { isDirectionTop }    from './helpers.js'

const StyledDragDrawer = styled.div({
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,

  display: 'flex',
  justifyContent: 'center',
  flexShrink: 0,
  alignItems: 'center',

  zIndex: 11,
  transition: 'background-color 0.2s linear',

  overflowY: 'auto',
  WebkitOverflowScrolling: 'touch',
})

interface DragDrawerProps {
  open: boolean
  disable: boolean
  children?: ReactNode
  onRequestClose?: () => void
  onDrag?: (event: { newPosition: number }) => void
  onOpen?: () => void
  allowClose?: boolean
  notifyWillClose?: (willClose: boolean) => void
  direction?: string
  modalElementClass?: string
  modalStyle?: React.CSSProperties
  containerElementClass?: string
  getContainerRef?: React.RefCallback<HTMLDivElement>
  getModalRef?: (drawer: HTMLDivElement) => void
  dontApplyListeners?: boolean
  id?: string
  parentElement?: DocumentFragment | Element
}

interface DragDrawerState {
  present: boolean
  thumb: number
  start: number
  position: number
}

const CLOSE_DURATION_MS = 300
const WEBKIT_REFLOW_DELAY_MS = 300
const DRAWER_SPRING = { type: 'spring', stiffness: 170, damping: 26 } as const

export default class DragDrawer extends Component<DragDrawerProps, DragDrawerState> {
  static defaultProps = {
    direction: 'bottom',

    allowClose: true,
    dontApplyListeners: false,
    containerElementClass: '',
    modalElementClass: '',
  }

  state = {
    /* eslint-disable react/destructuring-assignment */
    present: this.props.open,
    /* eslint-enable react/destructuring-assignment */
    thumb: 0,
    start: 0,
    position: 0,
  }

  MAX_NEGATIVE_SCROLL = 20

  SCROLL_TO_CLOSE = 75

  ALLOW_DRAWER_TRANSFORM = true

  private drawer: HTMLDivElement | null = null

  private modalElement: HTMLDivElement | null = null

  private closeTimer?: ReturnType<typeof setTimeout>

  private reflowTimer?: ReturnType<typeof setTimeout>

  private NEW_POSITION = 0

  private MOVING_POSITION = 0

  private NEGATIVE_SCROLL = 0

  static getDerivedStateFromProps({ open }: DragDrawerProps, { present }: DragDrawerState) {
    return open && !present ? { present: true } : null
  }

  componentDidUpdate(prevProps: DragDrawerProps) {
    const { open, onOpen, disable, dontApplyListeners } = this.props
    if (
      open !== prevProps.open ||
      disable !== prevProps.disable ||
      dontApplyListeners !== prevProps.dontApplyListeners
    ) {
      this.syncListeners()
    }
    if (!open && prevProps.open) {
      this.closeTimer = setTimeout(() => {
        this.setState({ present: false })
      }, CLOSE_DURATION_MS)
    }

    if (this.drawer) {
      this.getNegativeScroll(this.drawer)
    }

    if (open && !prevProps.open) {
      clearTimeout(this.closeTimer)
      onOpen?.()
    }
  }

  componentWillUnmount() {
    clearTimeout(this.closeTimer)
    this.removeListeners()
  }

  getPosition(hiddenPosition: number) {
    const { position } = this.state
    const { direction } = this.props

    if (isDirectionRight(direction)) {
      return hiddenPosition - position
    }
    return position
  }

  setModalElement = (element: HTMLDivElement | null) => {
    this.modalElement = element
    this.syncListeners()
  }

  syncListeners = () => {
    const { open, disable, dontApplyListeners } = this.props
    this.attachListeners(open && !disable && !dontApplyListeners ? this.modalElement : null)
  }

  attachListeners = (drawer: HTMLDivElement | null) => {
    if (this.drawer === drawer) return
    this.removeListeners()
    if (!drawer) return

    const { getModalRef, direction } = this.props
    this.drawer = drawer
    getModalRef?.(drawer)

    this.drawer.addEventListener('touchend', this.release)
    this.drawer.addEventListener('touchmove', this.drag)
    this.drawer.addEventListener('touchstart', this.tap)

    let position = 0

    if (isDirectionRight(direction)) {
      position = drawer.scrollWidth
    }

    this.setState({ position })
    this.reflowTimer = setTimeout(() => {
      // trigger reflow so webkit browsers calculate height properly 😔
      // https://bugs.webkit.org/show_bug.cgi?id=184905
      if (this.drawer !== drawer || !drawer.isConnected) return
      drawer.style.display = 'none'
      void drawer.offsetHeight /* eslint-disable-line no-void */
      drawer.style.display = ''
    }, WEBKIT_REFLOW_DELAY_MS)
  }

  removeListeners = () => {
    if (!this.drawer) return

    this.drawer.removeEventListener('touchend', this.release)
    this.drawer.removeEventListener('touchmove', this.drag)
    this.drawer.removeEventListener('touchstart', this.tap)
    clearTimeout(this.reflowTimer)
    this.drawer = null
  }

  tap = (event: TouchEvent) => {
    const { pageY, pageX } = event.touches[0]
    const { direction } = this.props

    const start = isDirectionBottom(direction) || isDirectionTop(direction) ? pageY : pageX

    // reset NEW_POSITION and MOVING_POSITION
    this.NEW_POSITION = 0
    this.MOVING_POSITION = 0

    this.setState(() => ({
      thumb: start,
      start,
    }))
  }

  drag = (event: TouchEvent) => {
    const { direction, notifyWillClose, onDrag } = this.props
    const { thumb, position } = this.state
    const { pageY, pageX } = event.touches[0]

    const movingPosition = isDirectionBottom(direction) || isDirectionTop(direction) ? pageY : pageX
    const delta = movingPosition - thumb
    const newPosition = isDirectionBottom(direction) ? position + delta : position - delta

    if (newPosition > 0 && this.ALLOW_DRAWER_TRANSFORM) {
      // stop android's pull to refresh behavior
      event.preventDefault()

      onDrag?.({ newPosition })
      // we set this, so we can access it in shouldWeCloseDrawer. Since setState is async, we're not guranteed we'll have the
      // value in time
      this.MOVING_POSITION = movingPosition
      this.NEW_POSITION = newPosition

      let positionThreshold = 0

      if (isDirectionRight(direction)) {
        positionThreshold = this.drawer?.scrollWidth ?? 0
      }

      if (newPosition < positionThreshold && this.shouldWeCloseDrawer()) {
        notifyWillClose?.(true)
      } else {
        notifyWillClose?.(false)
      }

      // not at the bottom
      if (this.NEGATIVE_SCROLL < newPosition) {
        this.setState(() => ({
          thumb: movingPosition,
          position: positionThreshold > 0 ? Math.min(newPosition, positionThreshold) : newPosition,
        }))
      }
    }
  }

  release = () => {
    const { direction } = this.props

    if (this.shouldWeCloseDrawer()) {
      this.onDismiss()
    } else {
      let newPosition = 0

      if (isDirectionRight(direction)) {
        newPosition = this.drawer?.scrollWidth ?? 0
      }

      this.setState(() => ({
        position: newPosition,
      }))
    }
  }

  getNegativeScroll = (element: HTMLDivElement) => {
    const { direction } = this.props
    const size = this.getElementSize()
    if (size === undefined) return

    if (isDirectionBottom(direction) || isDirectionTop(direction)) {
      this.NEGATIVE_SCROLL = size - element.scrollHeight - this.MAX_NEGATIVE_SCROLL
    } else {
      this.NEGATIVE_SCROLL = size - element.scrollWidth - this.MAX_NEGATIVE_SCROLL
    }
  }

  onDismiss = (): void => {
    const { allowClose, onRequestClose, direction } = this.props

    let defaultPosition = 0

    if (isDirectionRight(direction)) {
      defaultPosition = this.drawer?.scrollWidth ?? 0
    }

    if (allowClose === false) {
      // if we aren't going to allow close, let's animate back to the default position
      this.setState(() => ({
        position: defaultPosition,
        thumb: 0,
      }))
      return
    }

    this.setState(() => ({
      position: defaultPosition,
    }))

    // cleanup
    this.removeListeners()
    onRequestClose?.()
  }

  shouldWeCloseDrawer = () => {
    const { start: touchStart } = this.state
    const { direction } = this.props

    let initialPosition = 0

    if (isDirectionRight(direction)) {
      initialPosition = this.drawer?.scrollWidth ?? 0
    }

    if (this.MOVING_POSITION === initialPosition) return false

    if (isDirectionRight(direction)) {
      return (
        this.NEW_POSITION < initialPosition &&
        this.MOVING_POSITION - touchStart > this.SCROLL_TO_CLOSE
      )
    }
    if (isDirectionLeft(direction)) {
      return (
        this.NEW_POSITION >= initialPosition &&
        touchStart - this.MOVING_POSITION > this.SCROLL_TO_CLOSE
      )
    }
    if (isDirectionTop(direction)) {
      return (
        this.NEW_POSITION >= initialPosition &&
        touchStart - this.MOVING_POSITION > this.SCROLL_TO_CLOSE
      )
    }
    return (
      this.NEW_POSITION >= initialPosition &&
      this.MOVING_POSITION - touchStart > this.SCROLL_TO_CLOSE
    )
  }

  getDrawerOffset = (value: number) => {
    const { direction } = this.props
    if (isDirectionBottom(direction)) {
      return { y: value }
    }
    if (isDirectionTop(direction)) {
      return { y: -value }
    }
    if (isDirectionLeft(direction)) {
      return { x: -value }
    }
    if (isDirectionRight(direction)) {
      return { x: value }
    }
    return {}
  }

  getElementSize = () => {
    const { direction } = this.props
    if (isClientSide()) {
      return isDirectionBottom(direction) || isDirectionTop(direction)
        ? window.innerHeight
        : window.innerWidth
    }
    return undefined
  }

  onInnerInteraction = (event: React.SyntheticEvent) => {
    event.stopPropagation()
  }

  render() {
    const {
      containerElementClass,
      id,
      getContainerRef,
      direction,
      parentElement,
      children,
      modalElementClass,
      modalStyle,
      open,
    } = this.props

    const { present } = this.state

    // If drawer isn't open or in the process of opening/closing, then remove it from the DOM
    // also, if we're not client side we need to return early because createPortal is only
    // a clientside method
    if (!present || !isClientSide()) {
      return null
    }

    const hiddenPosition = this.getElementSize()
    if (hiddenPosition === undefined) return null

    const position = this.getPosition(hiddenPosition)

    // Style object for the container element
    let containerStyle = {
      backgroundColor: `rgba(55, 56, 56, ${open ? 0.6 : 0})`,
    } as React.CSSProperties

    // If direction is right, we set the overflowX property to 'hidden' to hide the x scrollbar during
    // the sliding animation
    if (isDirectionRight(direction)) {
      containerStyle = {
        ...containerStyle,
        overflowX: 'hidden',
      }
    }

    return createPortal(
      <RemoveScroll forwardProps>
        <StyledDragDrawer
          ref={getContainerRef}
          id={id}
          style={containerStyle}
          className={containerElementClass || ''}
          onClick={this.onDismiss}
          onKeyDown={this.onDismiss}
        >
          <motion.div
            ref={this.setModalElement}
            className={modalElementClass || ''}
            style={modalStyle}
            initial={this.getDrawerOffset(hiddenPosition)}
            animate={this.getDrawerOffset(open ? position : hiddenPosition)}
            transition={DRAWER_SPRING}
            onClick={this.onInnerInteraction}
            onKeyDown={this.onInnerInteraction}
          >
            {children}
          </motion.div>
        </StyledDragDrawer>
      </RemoveScroll>,
      parentElement ?? document.body
    )
  }
}
