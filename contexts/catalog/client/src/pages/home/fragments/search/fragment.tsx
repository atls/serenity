import { useIntl }             from 'react-intl'
import React                   from 'react'

import { Option }              from '@serenity/ui/search'
import { OptGroup }            from '@serenity/ui/search'
import { Search }              from '@serenity/ui/search'
import { Box }                 from '@ui/layout'
import { Column }              from '@ui/layout'
import { Layout }              from '@ui/layout'
import { Text }                from '@ui/text'

import { useCategories }       from './api/useCategories.js'
import { useSpecialistSearch } from './model/useSpecialistSearch.js'
import messages                from '../../locales/search.js'

export function SearchFragment() {
  const intl = useIntl()
  const data = useCategories()
  const { selectCategory, submitQuery } = useSpecialistSearch()
  return (
    <Box data-serenity-surface='' justifyContent='center' minHeight='calc(100vh - 56px)'>
      <Layout maxWidth={1200} px={[20, 20, 40]} boxSizing='border-box' width='100%'>
        <Column justifyContent='center'>
          <Layout maxWidth={760}>
            <Text
              color='title'
              fontSize={['massive', 'massive', 'biggest']}
              fontWeight='bold'
              lineHeight='extra'
            >
              {intl.formatMessage(messages.collected)}
            </Text>
          </Layout>
          <Layout flexBasis={[30, 30, 56]} />
          <Layout>
            <Search
              placeholder={intl.formatMessage(messages.looking)}
              size='large'
              autoFocus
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
          </Layout>
          <Layout flexBasis={100} />
        </Column>
      </Layout>
    </Box>
  )
}
