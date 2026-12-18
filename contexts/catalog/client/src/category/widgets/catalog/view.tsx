import type { CatalogCategoriesQuery } from '@serenity/api/serenity/public'

import { useQuery }                    from '@apollo/client/react'
import { useIntl }                     from 'react-intl'
import React                           from 'react'

import { CatalogCategoriesDocument }   from '@serenity/api/serenity/public'
import { Nav }                         from '@serenity/ui/layout'
import { Section }                     from '@serenity/ui/layout'
import { Link }                        from '@serenity/ui/link'
import { Text }                        from '@serenity/ui/text'

import { layer }                       from './styles.css.js'
import { menu }                        from './styles.css.js'
import { group }                       from './styles.css.js'
import { heading }                     from './styles.css.js'
import { entry }                       from './styles.css.js'

function Panel({
  groups,
  close,
}: {
  groups: CatalogCategoriesQuery['categoryGroups']['rows']
  close: () => void
}) {
  const intl = useIntl()
  return (
    <Nav
      display='block'
      className={layer}
      aria-label={intl.formatMessage({ id: 'catalog.title', defaultMessage: 'Каталог услуг' })}
    >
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
  const { data } = useQuery(CatalogCategoriesDocument, { skip: !visible })
  if (!visible) return null
  return <Panel groups={data?.categoryGroups.rows ?? []} close={close} />
}
