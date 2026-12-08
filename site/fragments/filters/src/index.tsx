import React         from 'react'

import type { FiltersProps } from './Filters.js'
import { Filters }   from './Filters.js'
import { useData }   from './useData.js'

const doNothing = () => {}

const FiltersFragment = ({
  title = '',
  activeCategory = '',
  selectCategory = doNothing,
  check = false,
}: Omit<FiltersProps, 'data'>) => {
  const data = useData()
  return (
    <Filters
      data={data}
      title={title}
      activeCategory={activeCategory}
      selectCategory={selectCategory}
      check={check}
    />
  )
}

export default FiltersFragment
