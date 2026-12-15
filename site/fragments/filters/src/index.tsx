import type { FiltersProps } from './Filters.js'

import React                 from 'react'

import { Filters }           from './Filters.js'
import { useData }           from './useData.js'

const doNothing = (): void => undefined

const FiltersFragment = ({
  title = '',
  activeCategory = '',
  selectCategory = doNothing,
  check = false,
}: Partial<Omit<FiltersProps, 'data'>>) => {
  const data = useData()

  return (
    <Filters
      data={data}
      title={title}
      activeCategory={activeCategory}
      check={check}
      selectCategory={selectCategory}
    />
  )
}

export default FiltersFragment
export { useSearchFilters } from './useSearchFilters.js'
