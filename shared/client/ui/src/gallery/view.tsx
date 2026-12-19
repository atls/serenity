'use client'

import { useState }  from 'react'
import { useIntl }   from 'react-intl'
import React         from 'react'

import { Button }    from '@serenity/ui/button'
import { Box }       from '@serenity/ui/layout'
import { Condition } from '@ui/condition'
import { quiet }     from '@serenity/ui/button'

import { Viewer }    from './viewer.js'
import { messages }  from './locales/messages.js'
import { strip }     from './styles.css.js'
import { tile }      from './styles.css.js'

interface Photo {
  id: string
  url: string
  name: string
}
export function Gallery({ photos }: { photos: ReadonlyArray<Photo> }) {
  const intl = useIntl()
  const [selected, setSelected] = useState<string>()
  const index = photos.findIndex((photo) => photo.id === selected)
  const current = index < 0 ? undefined : photos.at(index)
  if (!photos.length) return null
  const label = (item: Photo, i: number) =>
    item.name || intl.formatMessage(messages.photo, { index: i + 1 })
  return (
    <>
      <Box className={strip}>
        {photos.map((item, i) => (
          <Button
            key={item.id}
            type='button'
            shape={tile}
            style={{ backgroundImage: `url(${JSON.stringify(item.url)})` }}
            appearance={quiet}
            aria-label={label(item, i)}
            onClick={() => {
              setSelected(item.id)
            }}
          />
        ))}
      </Box>
      <Condition value={current}>
        {(photo) => (
          <Viewer
            name={label(photo, index)}
            url={photo.url}
            index={index}
            total={photos.length}
            onClose={() => {
              setSelected(undefined)
            }}
            onMove={(step) => {
              setSelected(photos[(index + step + photos.length) % photos.length].id)
            }}
          />
        )}
      </Condition>
    </>
  )
}
