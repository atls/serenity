import type { CatalogCategoriesQuery } from '@serenity/api/serenity/public'

import { useQuery }                    from '@apollo/client/react'
import { useIntl }                     from 'react-intl'
import { defineMessages }              from 'react-intl'
import React                           from 'react'

import { CatalogCategoriesDocument }   from '@serenity/api/serenity/public'
import { Button }                      from '@serenity/ui/button'
import { Nav }                         from '@serenity/ui/layout'
import { Section }                     from '@serenity/ui/layout'
import { Box }                         from '@serenity/ui/layout'
import { Link }                        from '@serenity/ui/link'
import { Loader }                      from '@serenity/ui/loader'
import { Text }                        from '@serenity/ui/text'
import { Condition }                   from '@ui/condition'

import { layer }                       from './styles.css.js'
import { menu }                        from './styles.css.js'
import { group }                       from './styles.css.js'
import { heading }                     from './styles.css.js'
import { entry }                       from './styles.css.js'
import { feedback }                    from './styles.css.js'

const messages = defineMessages({
  title: { id: 'catalog.title', defaultMessage: 'Каталог услуг' },
  loading: { id: 'catalog.loading', defaultMessage: 'Загружаем каталог услуг…' },
  empty: { id: 'catalog.empty', defaultMessage: 'В каталоге пока нет услуг' },
  error: { id: 'catalog.error', defaultMessage: 'Не удалось загрузить каталог' },
  retry: { id: 'catalog.retry', defaultMessage: 'Повторить' },
})

function Panel({
  groups,
  close,
}: {
  groups: CatalogCategoriesQuery['categoryGroups']['rows']
  close: () => void
}) {
  const intl = useIntl()
  return (
    <Nav display='block' className={layer} aria-label={intl.formatMessage(messages.title)}>
      <Section display='block' className={menu}>
        {groups.map((item) => (
          <Section key={item.id} flexDirection='column' className={group}>
            <Text className={heading}>{item.name}</Text>
            {item.children.map((child) => (
              <Link
                key={child.id}
                className={entry}
                variant='standalone'
                href={`/specialists?${new URLSearchParams({ catId: child.id })}`}
                onClick={close}
              >
                {child.name}
              </Link>
            ))}
          </Section>
        ))}
      </Section>
    </Nav>
  )
}

export function Catalog({ visible, close }: { visible: boolean; close: () => void }) {
  const intl = useIntl()
  const { data, loading, error, refetch } = useQuery(CatalogCategoriesDocument, { skip: !visible })
  if (!visible) return null
  const groups = data?.categoryGroups.rows.filter((item) => item.children.length > 0) ?? []
  if (!loading && !error && groups.length > 0) return <Panel groups={groups} close={close} />
  const failed = !loading && Boolean(error)
  let message: keyof typeof messages = 'empty'
  if (loading) message = 'loading'
  if (failed) message = 'error'
  return (
    <Section className={layer} aria-label={intl.formatMessage(messages.title)}>
      <Box className={feedback} flexDirection='column'>
        <Condition match={loading}>
          <Loader />
        </Condition>
        <Text role={failed ? 'alert' : 'status'}>{intl.formatMessage(messages[message])}</Text>
        {failed && (
          <Button
            type='button'
            onClick={() => {
              refetch().catch(() => undefined)
            }}
          >
            {intl.formatMessage(messages.retry)}
          </Button>
        )}
      </Box>
    </Section>
  )
}
