import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'
import assert                                 from 'node:assert/strict'
import { it }                                 from 'node:test'

import { MockedProvider }                     from '@apollo/client/testing/react'
import { fireEvent }                          from '@testing-library/react'
import { render }                             from '@testing-library/react'
import { IntlProvider }                       from 'react-intl'
import React                                  from 'react'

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
        <Catalog visible={visible} close={close} />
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

it('distinguishes loading, failure and an empty catalog, and retries on request', async (t) => {
  const view = render(
    <MockedProvider
      mocks={[
        { request: { query }, error: new Error('Unavailable'), delay: 50 },
        { request: { query }, result: { data: { categoryGroups: { rows: [] } } } },
      ]}
    >
      <IntlProvider locale='ru' defaultLocale='ru'>
        <Catalog visible close={() => undefined} />
      </IntlProvider>
    </MockedProvider>
  )
  t.after(view.unmount)
  assert.match(view.getByRole('status').textContent, /Загружаем каталог/u)
  assert.ok(view.container.querySelector('canvas[aria-hidden=true]'))
  const failure = await view.findByRole('alert')
  assert.equal(view.container.querySelector('canvas'), null)
  assert.match(failure.textContent, /Не удалось загрузить каталог/u)
  fireEvent.click(view.getByRole('button', { name: 'Повторить' }))
  const empty = await view.findByText('В каталоге пока нет услуг')
  assert.equal(empty, view.getByRole('status'))
  assert.equal(view.queryByRole('alert'), null)
})
