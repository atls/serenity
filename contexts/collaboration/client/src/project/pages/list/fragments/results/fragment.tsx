import type { SearchProjectsQuery } from '@serenity/api/serenity/public'

import React                        from 'react'

import { Section }                  from '@serenity/ui/layout'
import { Box }                      from '@serenity/ui/layout'
import { Link }                     from '@serenity/ui/link'
import { Portrait }                 from '@serenity/ui/portrait'
import { Text }                     from '@serenity/ui/text'
import { Condition }                from '@ui/condition'
import { intl }                     from '@collaboration/client/intl'
import { budget }                   from '@collaboration/client/project/budget'
import { displayName }              from '@collaboration/client/specialist/name'
import { caption }                  from '@serenity/ui/layout'

import { row }                      from './styles.css.js'
import { line }                     from './styles.css.js'
import { name }                     from './styles.css.js'
import { price }                    from './styles.css.js'
import { customer }                 from './styles.css.js'
import { person }                   from './styles.css.js'
import { address }                  from './styles.css.js'
import messages                     from './locales/messages.js'

type Project = SearchProjectsQuery['search']['projects']['rows'][number]

function Order({ item }: { item: Project }) {
  const author = displayName(item.owner)
  return (
    <Section className={row} flexDirection='column'>
      <Condition match={Boolean(author)}>
        <Box className={customer}>
          <Portrait name={author} url={item.owner.profile?.photo?.url} size={44} />
          <Box flexDirection='column'>
            <Text className={person}>{author}</Text>
            <Text className={caption}>{intl.formatMessage(messages.customer)}</Text>
          </Box>
        </Box>
      </Condition>
      <Box className={line}>
        <Link className={name} href={`/projects/${encodeURIComponent(item.id)}`}>
          {item.name}
        </Link>
        <Text className={price}>{budget(intl, item.budget)}</Text>
        <Condition match={Boolean(item.address.formatted)}>
          <Text className={address}>{item.address.formatted}</Text>
        </Condition>
      </Box>
      <Text className={caption}>{item.category.name}</Text>
      <Text>{item.description}</Text>
    </Section>
  )
}
export function Projects({ items }: { items: Array<Project> }) {
  return items.map((item) => <Order key={item.id} item={item} />)
}
