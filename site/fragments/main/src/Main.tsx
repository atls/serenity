import type { IntlShape } from 'react-intl'

import React              from 'react'

import { Box }            from '@ui/layout'
import { Column }         from '@ui/layout'
import { Layout }         from '@ui/layout'
import { Option }         from '@ui/search'
import { OptGroup }       from '@ui/search'
import { Search }         from '@ui/search'
import { Text }           from '@ui/text'

import messages           from './messages.js'

interface MainProps {
  intl: IntlShape
  data?: Array<{ id: string; name: string }>
  onChangeSearch?: (value: string) => void
  onSelectOption?: (id: string) => void
  onSelectValue?: (value: string) => void
}

const doNothing = (): void => undefined

export const Main = ({
  intl,
  data = [],
  onChangeSearch = doNothing,
  onSelectOption = doNothing,
  onSelectValue = doNothing,
}: MainProps) => (
  <Box justifyContent='center' bg='stardust' height='calc(100vh - 56px)'>
    <Layout maxWidth={1200} px={[20, 20, 40]} boxSizing='border-box' width='100%'>
      <Column justifyContent='center'>
        <Layout maxWidth={760}>
          <Text
            color='white'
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
            showSearch={{ optionFilterProp: 'label' }}
            autoFocus
            label={intl.formatMessage(messages.looking)}
            onSearch={onChangeSearch}
            onSelect={onSelectOption}
            onSelectValue={onSelectValue}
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
