import type { PublicSpecialistFragment } from '@serenity/api/serenity/public'

import { useCallback }                   from 'react'
import { useEffect }                     from 'react'
import { useRef }                        from 'react'
import { useState }                      from 'react'
import { useIntl }                       from 'react-intl'
import React                             from 'react'

import * as styles                       from './styles.css.js'
import messages                          from './messages.js'

const previous = new URL('./assets/previous.svg', import.meta.url)
const next = new URL('./assets/next.svg', import.meta.url)
const close = new URL('./assets/close.svg', import.meta.url)
const swipeThreshold = 40

export function Viewer({
  work,
  onClose,
}: {
  work: PublicSpecialistFragment['portfolio'][number]
  onClose: () => void
}) {
  const intl = useIntl()
  const dialog = useRef<HTMLDialogElement>(null)
  const start = useRef<{ x: number; y: number } | null>(null)
  const [index, setIndex] = useState(0)
  const count = work.images.length
  const current = work.images[index]
  const move = useCallback(
    (by: number) => {
      setIndex((position) => (position + by + count) % count)
    },
    [count]
  )
  useEffect(() => {
    const element = dialog.current
    if (!element) return undefined
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') move(1)
      if (event.key === 'ArrowLeft') move(-1)
    }
    element.addEventListener('keydown', handleKey)
    element.showModal()
    return () => {
      element.removeEventListener('keydown', handleKey)
      element.close()
    }
  }, [move])
  return (
    <dialog
      ref={dialog}
      aria-label={work.name}
      className={styles.dialog}
      onCancel={(event) => {
        event.preventDefault()
        event.currentTarget.close()
        onClose()
      }}
      onTouchStart={(event) => {
        const point = event.touches[0]
        start.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null
      }}
      onTouchEnd={(event) => {
        const point = event.changedTouches[0]
        const from = start.current
        start.current = null
        if (!from || !event.changedTouches.length) return
        const dx = point.clientX - from.x
        if (Math.abs(dx) >= swipeThreshold && Math.abs(dx) > Math.abs(point.clientY - from.y))
          move(dx < 0 ? 1 : -1)
      }}
    >
      <button
        type='button'
        className={styles.close}
        aria-label={intl.formatMessage(messages.close)}
        style={{ backgroundImage: `url("${close.pathname}")` }}
        onClick={() => {
          dialog.current?.close()
          onClose()
        }}
      />
      <figure className={styles.figure}>
        <picture>
          <img alt={work.name} src={current.url} draggable={false} />
        </picture>
        <figcaption aria-live='polite'>
          {work.name} · {intl.formatNumber(index + 1)} / {intl.formatNumber(count)}
        </figcaption>
      </figure>
      {count > 1 && (
        <>
          <button
            type='button'
            className={styles.previous}
            aria-label={intl.formatMessage(messages.previous)}
            style={{ backgroundImage: `url("${previous.pathname}")` }}
            onClick={() => {
              move(-1)
            }}
          />
          <button
            type='button'
            className={styles.next}
            aria-label={intl.formatMessage(messages.next)}
            style={{ backgroundImage: `url("${next.pathname}")` }}
            onClick={() => {
              move(1)
            }}
          />
        </>
      )}
    </dialog>
  )
}
