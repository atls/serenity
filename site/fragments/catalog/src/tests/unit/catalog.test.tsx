import 'global-jsdom/register'
import assert             from 'node:assert/strict'
import { it }             from 'node:test'

import { MockedProvider } from '@apollo/client/testing/react'
import { render }         from '@testing-library/react'
import React              from 'react'

import { ThemeProvider }  from '@ui/theme'

import { query }          from '../../useData.js'
import Catalog            from '../../index.js'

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

it('renders the Catalog fragment', (t) => {
  const view = render(
    <MockedProvider mocks={mocks}>
      <ThemeProvider>
        <Catalog />
      </ThemeProvider>
    </MockedProvider>
  )
  t.after(view.unmount)

  assert.equal(view.queryByRole('link'), null)
})
