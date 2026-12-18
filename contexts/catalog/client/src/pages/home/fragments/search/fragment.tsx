'use client'

import { useIntl }             from 'react-intl'
import React                   from 'react'

import { Box }                 from '@serenity/ui/layout'
import { Option }              from '@serenity/ui/search'
import { OptGroup }            from '@serenity/ui/search'
import { Search }              from '@serenity/ui/search'
import { Title }               from '@serenity/ui/text'

import { useCategories }       from './hooks/categories.js'
import { useSpecialistSearch } from './hooks/specialist-search.js'
import { hero }                from './styles.css.js'
import { headline }            from './styles.css.js'
import messages                from '../../locales/search.js'

export function SearchFragment() {
  const intl = useIntl()
  const data = useCategories()
  const { selectCategory, submitQuery } = useSpecialistSearch()
  return (
    <Box className={hero} flexDirection='column'>
      <Title className={headline}>{intl.formatMessage(messages.collected)}</Title>
      <Search
        placeholder={intl.formatMessage(messages.looking)}
        size='large'
        onSelect={selectCategory}
        onSelectValue={submitQuery}
      >
        <OptGroup label={`${intl.formatMessage(messages.matches)}:`}>
          {data.map((item) => (
            <Option key={item.id} value={item.id} label={item.name}>
              {item.name}
            </Option>
          ))}
        </OptGroup>
      </Search>
    </Box>
  )
}
