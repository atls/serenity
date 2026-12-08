import { useRouter }   from 'next/router.js'
import { useState }    from 'react'
import { useIntl }     from 'react-intl'
import React           from 'react'

import { useChat }     from '@ui/chat'

import { Specialists } from './Specialists.js'
import { useData }     from './useData.js'

const SpecialistsFragment = ({ activeCategory = '' }) => {
  const router = useRouter()
  const rawQuery = router.query.q
  const searchDefaultValue = (Array.isArray(rawQuery) ? rawQuery[0] : rawQuery) ?? ''
  const [query, onSearch] = useState(searchDefaultValue)
  const intl = useIntl()
  const data = useData(query, activeCategory)
  const { openChat } = useChat('chat')

  return (
    <Specialists
      intl={intl}
      specialists={data}
      onSearch={onSearch}
      searchDefaultValue={searchDefaultValue}
      onContact={openChat}
    />
  )
}

export default SpecialistsFragment
