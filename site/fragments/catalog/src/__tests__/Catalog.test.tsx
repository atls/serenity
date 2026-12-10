import '@testing/fragment-dom'

import { it }                     from 'node:test'

import { MockedProvider }         from '@apollo/client/testing/index.js'
import React                      from 'react'

import { ThemeProvider }          from '@ui/theme'
import { assertFragmentSnapshot } from '@testing/fragment-dom'
import { renderFragment }         from '@testing/fragment-dom'

import { query }                  from '../useData.js'
import Catalog                    from '../index.js'

const mocks = [
  {
    request: { query },
    result: {
      data: {
        categoryGroups: {
          rows: [
            {
              id: 1,
              name: 'name',
              children: [
                {
                  id: 1,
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
    <MockedProvider mocks={mocks} addTypename={false}>
      <ThemeProvider>
        <Catalog />
      </ThemeProvider>
    </MockedProvider>
  )

  await assertFragmentSnapshot(fragment, new URL('./Catalog.snapshot.txt', import.meta.url))
})
