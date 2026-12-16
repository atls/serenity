import type { Photo } from './upload.js'

import { useId }      from 'react'
import { useEffect }  from 'react'
import { useState }   from 'react'
import { useIntl }    from 'react-intl'
import React          from 'react'

import * as styles    from './styles.css.js'
import { messages }   from './locales/messages.js'

function Preview({ photo }: { photo: Photo }) {
  const [url, setUrl] = useState<string>()
  useEffect(() => {
    if ('url' in photo) return undefined
    const preview = URL.createObjectURL(photo)
    setUrl(preview)
    return () => {
      URL.revokeObjectURL(preview)
    }
  }, [photo])
  const src = 'url' in photo ? photo.url : url
  return src ? (
    <picture>
      <img alt='' src={src} width={90} height={72} />
    </picture>
  ) : null
}

export function Photos({
  photos,
  change,
  invalid,
  label,
  className,
}: {
  photos: Array<Photo>
  change: (items: Array<Photo>) => void
  label: string
  className?: string
  invalid: () => void
}) {
  const intl = useIntl()
  const picker = useId()
  return (
    <div className={[styles.photos, className].join(' ')}>
      {photos.map((photo, index) => (
        <button
          key={
            'id' in photo ? `${photo.id}:${index}` : `${photo.name}:${photo.lastModified}:${index}`
          }
          type='button'
          className={styles.thumbnail}
          aria-label={intl.formatMessage(messages.remove, { index: index + 1 })}
          onClick={() => {
            change(photos.filter((_, position) => position !== index))
          }}
        >
          <Preview photo={photo} />
          <span aria-hidden>×</span>
        </button>
      ))}
      <label className={styles.picker} htmlFor={picker}>
        <input
          id={picker}
          type='file'
          accept='image/jpeg,image/webp,image/png'
          multiple
          onChange={(event) => {
            const files = Array.from(event.currentTarget.files ?? [])
            event.currentTarget.value = ''
            if (
              files.some((file) => !['image/png', 'image/jpeg', 'image/webp'].includes(file.type))
            ) {
              invalid()
              return
            }
            change([...photos, ...files])
          }}
        />
        {label}
      </label>
    </div>
  )
}
