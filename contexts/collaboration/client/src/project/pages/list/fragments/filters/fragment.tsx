import { useIntl }        from 'react-intl'
import React              from 'react'

import { CategoryFilter } from '@catalog/client/category/filter'

import messages           from '../../locales/messages.js'

export function Filters({ active, onSelect }: { active: string; onSelect: (id: string) => void }) {
  const intl = useIntl()

  return (
    <CategoryFilter
      title={intl.formatMessage(messages.filterTitle)}
      activeCategory={active}
      selectCategory={onSelect}
      check
    />
  )
}
