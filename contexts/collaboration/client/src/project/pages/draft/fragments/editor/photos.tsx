import type { Draft } from '../../model/editor.js'

import { useEffect }  from 'react'
import { useState }   from 'react'
import { useIntl }    from 'react-intl'
import React          from 'react'

import * as styles    from './styles.css.js'
import { messages }   from '../../locales/messages.js'

export type Photo = Draft['photos'][number] | File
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
}: {
  photos: Array<Photo>
  change: (items: Array<Photo>) => void
  invalid: () => void
}) {
  const intl = useIntl()
  return (
    <div className={styles.photos}>
      {photos.map((photo, index) => (
        <button
          key={'id' in photo ? photo.id : `${photo.name}:${photo.lastModified}:${index}`}
          type='button'
          className={styles.thumbnail}
          aria-label={intl.formatMessage(messages.remove, { index: index + 1 })}
          onClick={() => {
            change(photos.filter((item) => item !== photo))
          }}
        >
          <Preview photo={photo} />
          <span aria-hidden>×</span>
        </button>
      ))}
      <label className={styles.picker} htmlFor='draft-images'>
        <input
          id='draft-images'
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
        {intl.formatMessage(messages.image)}
      </label>
    </div>
  )
}
