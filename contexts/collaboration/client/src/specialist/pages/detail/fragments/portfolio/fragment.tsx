import type { Work } from '../../interfaces/detail.js'

import { useState }  from 'react'
import { useIntl }   from 'react-intl'
import React         from 'react'

import { Button }    from '@serenity/ui/button'
import { Box }       from '@serenity/ui/layout'
import { Section }   from '@serenity/ui/layout'
import { Text }      from '@serenity/ui/text'
import { Gallery }   from '@ui/gallery'
import { quiet }     from '@serenity/ui/button'
import { heading }   from '@serenity/ui/layout'

import { strip }     from '../../styles.css.js'
import { tile }      from '../../styles.css.js'
import { photo }     from '../../styles.css.js'
import messages      from '../../locales/messages.js'
export function Portfolio({ works }: { works: Array<Work> }) {
  const [selected, setSelected] = useState<Work>()
  const intl = useIntl()
  if (!works.length) return null
  return (
    <Section flexDirection='column'>
      <Text className={heading}>{intl.formatMessage(messages.portfolio)}</Text>
      <Box className={strip}>
        {works.map((work) => {
          const image = work.images.at(0)
          if (!image) return null
          return (
            <Button
              key={image.id}
              type='button'
              shape={tile}
              appearance={quiet}
              onClick={() => {
                setSelected(work)
              }}
            >
              <Box flexDirection='column' style={{ width: '100%' }}>
                <Box
                  className={photo}
                  style={{ backgroundImage: `url(${JSON.stringify(image.url)})` }}
                />
                <Text>{work.name}</Text>
              </Box>
            </Button>
          )
        })}
      </Box>
      <Gallery
        visible={Boolean(selected)}
        images={selected?.images ?? []}
        name={selected?.name}
        onClose={() => {
          setSelected(undefined)
        }}
      />
    </Section>
  )
}
