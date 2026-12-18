import type { SearchProjectsQuery } from '@serenity/api/serenity/public'

import { useState }                 from 'react'
import { useIntl }                  from 'react-intl'
import React                        from 'react'

import { Button }                   from '@serenity/ui/button'
import { Section }                  from '@serenity/ui/layout'
import { Box }                      from '@serenity/ui/layout'
import { Link }                     from '@serenity/ui/link'
import { Text }                     from '@serenity/ui/text'
import { Condition }                from '@ui/condition'
import { quiet }                    from '@serenity/ui/button'
import { caption }                  from '@serenity/ui/layout'

import { budget }                   from '../../../../budget.js'
import { list }                     from './styles.css.js'
import { row }                      from './styles.css.js'
import { line }                     from './styles.css.js'
import { name }                     from './styles.css.js'
import { pages }                    from './styles.css.js'
import { page }                     from './styles.css.js'
import { range }                    from './styles.css.js'
import messages                     from '../../locales/results.js'
const size = 5
export function Projects({ items }: { items: SearchProjectsQuery['search']['projects']['rows'] }) {
  const intl = useIntl()
  const [index, setIndex] = useState(0)
  const count = Math.ceil(items.length / size)
  if (!items.length) return <Text>{intl.formatMessage(messages.empty)}</Text>
  const current = Math.min(index, count - 1)
  const offset = current * size
  const numbers = Array.from(new Set([0, current - 1, current, current + 1, count - 1])).filter(
    (i) => i >= 0 && i < count
  )
  return (
    <Section flexDirection='column' className={list}>
      {items.slice(offset, offset + size).map((item) => (
        <Box key={item.id} className={row} flexDirection='column'>
          <Box className={line}>
            <Link className={name} href={`/projects/${encodeURIComponent(item.id)}`}>
              {item.name}
            </Link>
            <Text>{budget(intl, item.budget)}</Text>
          </Box>
          <Text className={caption}>{item.category.name}</Text>
          <Text>{item.description}</Text>
        </Box>
      ))}
      <Condition match={count > 1}>
        <Box className={pages}>
          <Text className={range}>
            {intl.formatMessage(messages.range, {
              from: offset + 1,
              to: Math.min(items.length, offset + size),
              total: items.length,
            })}
          </Text>
          {numbers.map((n, i) => (
            <React.Fragment key={n}>
              <Condition match={i > 0 && n - numbers[i - 1] > 1}>
                <Text aria-hidden>…</Text>
              </Condition>
              <Button
                type='button'
                shape={page}
                appearance={current === n ? undefined : quiet}
                aria-current={current === n ? 'page' : undefined}
                onClick={() => {
                  setIndex(n)
                }}
              >
                {intl.formatNumber(n + 1)}
              </Button>
            </React.Fragment>
          ))}
        </Box>
      </Condition>
    </Section>
  )
}
