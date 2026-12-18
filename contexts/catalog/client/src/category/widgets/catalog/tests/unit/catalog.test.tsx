import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'
import assert                                 from 'node:assert/strict'
import { it }                                 from 'node:test'

import { MockedProvider }                     from '@apollo/client/testing/react'
import { fireEvent }                          from '@testing-library/react'
import { render }                             from '@testing-library/react'
import { IntlProvider }                       from 'react-intl'
import React                                  from 'react'

import { ThemeProvider }                      from '@ui/theme'
import { CatalogCategoriesDocument as query } from '@serenity/api/serenity/public'
const { Catalog } = await import('../../index.js')

const mocks = [
  {
    request: { query },
    result: {
      data: {
        categoryGroups: {
          __typename: 'CategoryGroupsList',
          rows: [
            {
              __typename: 'CategoryGroup',
              id: '1',
              name: 'name',
              children: [
                {
                  __typename: 'Category',
                  id: '1',
                  name: 'name',
                },
              ],
            },
          ],
        },
      },
    },
  },
]

it('loads the catalog on demand and closes it on category selection', async (t) => {
  const close = t.mock.fn()
  const panel = (visible: boolean) => (
    <MockedProvider mocks={mocks}>
      <IntlProvider locale='ru' defaultLocale='ru'>
        <ThemeProvider>
          <Catalog visible={visible} close={close} />
        </ThemeProvider>
      </IntlProvider>
    </MockedProvider>
  )
  const view = render(panel(false))
  t.after(view.unmount)
  assert.equal(view.queryByRole('link'), null)
  view.rerender(panel(true))
  const item = await view.findByRole('link', { name: 'name' })
  assert.equal(item.getAttribute('href'), '/specialists?catId=1')
  fireEvent.click(item, { ctrlKey: true })
  assert.equal(close.mock.callCount(), 1)
})
