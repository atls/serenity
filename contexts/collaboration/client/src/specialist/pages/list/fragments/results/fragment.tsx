import type { SearchSpecialistsQuery } from '@serenity/api/serenity/public'

import React                           from 'react'

import { Contact }                     from '@collaboration/client/specialist/contact'
import { Works }                       from '@collaboration/client/specialist/portfolio'
import { Box }                         from '@serenity/ui/layout'
import { Link }                        from '@serenity/ui/link'
import { Portrait }                    from '@serenity/ui/portrait'
import { Text }                        from '@serenity/ui/text'
import { Condition }                   from '@ui/condition'
import { intl }                        from '@collaboration/client/intl'
import { specialistTitle }             from '@collaboration/client/specialist/title'
import { caption }                     from '@serenity/ui/layout'

import { profile }                     from './locales/messages.js'
import { header }                      from './styles.css.js'
import { card }                        from './styles.css.js'
import { name }                        from './styles.css.js'
import { author }                      from './styles.css.js'
export function Specialists({
  items,
  loginUrl,
}: {
  loginUrl: (path: string) => string
  items: SearchSpecialistsQuery['search']['specialists']['rows']
}) {
  return (
    <Box flexDirection='column'>
      {items.map((item) => {
        const title = specialistTitle(item)
        const photo = item.profile?.photo?.url
        const url = `/specialists/${encodeURIComponent(item.id)}`
        return (
          <Box key={item.id} className={card} flexDirection='column'>
            <Box className={header}>
              <Link
                variant='standalone'
                href={url}
                aria-label={intl.formatMessage(profile, { name: title })}
              >
                <Portrait name={title} url={photo} />
              </Link>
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
              <Condition match={Boolean(item.profile)}>
                <Contact id={item.id} name={title} photo={photo} href={loginUrl(url)} compact />
              </Condition>
            </Box>
            <Text>{item.description}</Text>
            <Works works={item.portfolio} />
          </Box>
        )
      })}
    </Box>
  )
}
