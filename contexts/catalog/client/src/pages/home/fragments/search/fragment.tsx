'use client'

import type { CategoriesQuery } from '@serenity/api/serenity/public'

import { useIntl }              from 'react-intl'
import React                    from 'react'

import { Box }                  from '@serenity/ui/layout'
import { Option }               from '@serenity/ui/search'
import { OptGroup }             from '@serenity/ui/search'
import { Search }               from '@serenity/ui/search'
import { Title }                from '@serenity/ui/text'

import { useSpecialistSearch }  from './hook/hook.js'
import { hero }                 from './styles.css.js'
import { headline }             from './styles.css.js'
import messages                 from '../../locales/search.js'

export function SearchFragment({
  categories,
}: {
  categories: CategoriesQuery['categories']['rows']
}) {
  const intl = useIntl()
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
          {categories.map((item) => (
            <Option key={item.id} value={item.id} label={item.name}>
              {item.name}
            </Option>
          ))}
        </OptGroup>
      </Search>
    </Box>
  )
}
