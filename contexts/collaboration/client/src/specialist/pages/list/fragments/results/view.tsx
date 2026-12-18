import type { SearchSpecialistsQuery } from '@serenity/api/serenity/public'

import { useIntl }                     from 'react-intl'
import React                           from 'react'

import { Box }                         from '@serenity/ui/layout'
import { Link }                        from '@serenity/ui/link'
import { Portrait }                    from '@serenity/ui/portrait'
import { Text }                        from '@serenity/ui/text'
import { caption }                     from '@serenity/ui/layout'
import { identity }                    from '@serenity/ui/layout'

import { Contact }                     from '../../../../widgets/contact/index.js'
import { displayName }                 from '../../../../name.js'
import { card }                        from './styles.css.js'
import { name }                        from './styles.css.js'
import { works }                       from './styles.css.js'
import { cover }                       from './styles.css.js'
import { author }                      from './styles.css.js'
export function Specialists({
  items,
  loginUrl,
}: {
  loginUrl?: string
  items: SearchSpecialistsQuery['search']['specialists']['rows']
}) {
  const intl = useIntl()
  if (!items.length)
    return (
      <Text>
        {intl.formatMessage({
          id: 'specialist.results.empty',
          defaultMessage: 'Специалистов не найдено. Измените запрос или выберите другой раздел.',
        })}
      </Text>
    )
  return (
    <Box flexDirection='column'>
      {items.map((item) => {
        const title = displayName(item)
        const photo = item.profile.photo?.url
        const url = `/specialists/${encodeURIComponent(item.id)}`
        return (
          <Box key={item.id} className={card} flexDirection='column'>
            <Box className={identity} flexWrap='wrap'>
              <Portrait name={title} url={photo} />
              <Box className={author} flexDirection='column'>
                <Link href={url} className={name}>
                  {title}
                </Link>
                <Text className={caption}>
                  {intl.formatList(item.specialisation?.main?.map((entry) => entry.name) ?? [], {
                    type: 'unit',
                  })}
                </Text>
              </Box>
              <Contact id={item.id} name={title} photo={photo} href={loginUrl} path={url} />
            </Box>
            <Text>{item.description}</Text>
            {item.portfolio.length > 0 && (
              <Box className={works}>
                {item.portfolio.slice(0, 3).map((work) => {
                  const image = work.images.at(0)
                  if (!image) return null
                  return (
                    <Link key={image.id} href={url} aria-label={work.name}>
                      <Text
                        className={cover}
                        style={{ backgroundImage: `url(${JSON.stringify(image.url)})` }}
                      />
                    </Link>
                  )
                })}
              </Box>
            )}
          </Box>
        )
      })}
    </Box>
  )
}
