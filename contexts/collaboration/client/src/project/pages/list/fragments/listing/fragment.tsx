import type { useSearchFilters } from '../../../../../listing/features/filters/index.js'

import { useIntl }               from 'react-intl'
import React                     from 'react'

import { CategoryFilter }        from '@catalog/client/category/filter'

import { ResultsLayout }         from '../../../../../listing/widgets/results/index.js'
import { Results }               from '../results/fragment.js'
import messages                  from '../../locales/messages.js'

export function Listing({
  activeCategory,
  selectCategory,
  searchQuery,
  onSearch,
}: ReturnType<typeof useSearchFilters>) {
  const intl = useIntl()

  return (
    <ResultsLayout
      variant='projects'
      filters={
        <CategoryFilter
          title={intl.formatMessage(messages.filterTitle)}
          activeCategory={activeCategory}
          selectCategory={selectCategory}
          check
        />
      }
    >
      <Results activeCategory={activeCategory} query={searchQuery} onSearch={onSearch} />
    </ResultsLayout>
  )
}
