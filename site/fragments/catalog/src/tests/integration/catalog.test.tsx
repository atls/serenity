import '@testing/fragment-dom'

import { it }                     from 'node:test'

import { MockedProvider }         from '@apollo/client/testing/react'
import React                      from 'react'

import { ThemeProvider }          from '@ui/theme'
import { assertFragmentSnapshot } from '@testing/fragment-dom'
import { renderFragment }         from '@testing/fragment-dom'

import { query }                  from '../../hook/hook.js'
import Catalog                    from '../../index.js'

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

it('renders the Catalog fragment', async (t) => {
  const fragment = renderFragment(
    t,
    <MockedProvider mocks={mocks}>
      <ThemeProvider>
        <Catalog />
      </ThemeProvider>
    </MockedProvider>
  )

  await assertFragmentSnapshot(
    fragment,
    new URL('./fixtures/catalog.snapshot.txt', import.meta.url)
  )
})
