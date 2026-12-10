import '@testing/fragment-dom'

import { it }                     from 'node:test'

import { MockedProvider }         from '@apollo/client/testing/index.js'
import React                      from 'react'

import { ThemeProvider }          from '@ui/theme'
import { assertFragmentSnapshot } from '@testing/fragment-dom'
import { renderFragment }         from '@testing/fragment-dom'

import { query }                  from '../useData.js'
import Filters                    from '../index.js'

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

it('renders the Filters fragment', async (t) => {
  const fragment = renderFragment(
    t,
    <MockedProvider mocks={mocks}>
      <ThemeProvider>
        <Filters />
      </ThemeProvider>
    </MockedProvider>
  )

  await assertFragmentSnapshot(fragment, new URL('./Filters.snapshot.txt', import.meta.url))
})
