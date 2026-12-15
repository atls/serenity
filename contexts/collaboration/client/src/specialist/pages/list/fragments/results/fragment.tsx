import { useIntl }     from 'react-intl'
import React           from 'react'

import { useChat }     from '@ui/chat'

import { Specialists } from './view.js'
import { useResults }  from './api/useResults.js'

export const Results = ({
  activeCategory,
  query,
  onSearch,
}: {
  activeCategory: string
  query: string
  onSearch: (text: string) => void
}) => {
  const intl = useIntl()
  const data = useResults(query, activeCategory)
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
