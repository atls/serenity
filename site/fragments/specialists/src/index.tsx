import { useIntl }     from 'react-intl'
import React           from 'react'

import { useChat }     from '@ui/chat'

import { Specialists } from './Specialists.js'
import { useData }     from './useData.js'

const SpecialistsFragment = ({
  activeCategory,
  query,
  onSearch,
}: {
  activeCategory: string
  query: string
  onSearch: (text: string) => void
}) => {
  const intl = useIntl()
  const data = useData(query, activeCategory)
  const { openChat } = useChat('chat')

  return (
    <Specialists
      intl={intl}
      specialists={data}
      searchDefaultValue={query}
      onSearch={onSearch}
      onContact={openChat}
    />
  )
}

export default SpecialistsFragment
