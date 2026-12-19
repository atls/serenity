import type { FilterCategoriesQuery } from '@serenity/api/serenity/public'

import { useIntl }                    from 'react-intl'
import React                          from 'react'

import { CategoryFilter }             from '@catalog/client/category/filter'

import messages                       from '../../locales/messages.js'

export function Filters({
  active,
  onSelect,
  groups,
}: {
  groups: FilterCategoriesQuery['categoryGroups']['rows']
  active: string
  onSelect: (id: string) => void
}) {
  const intl = useIntl()

  return (
    <CategoryFilter
      groups={groups}
      title={intl.formatMessage(messages.filterTitle)}
      activeCategory={active}
      selectCategory={onSelect}
      check
    />
  )
}
