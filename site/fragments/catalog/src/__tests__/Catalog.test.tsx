import { it } from 'node:test'
import { assertFragmentSnapshot, renderFragment } from '@testing/fragment-dom'
import { MockedProvider } from '@apollo/react-testing'
import React              from 'react'

import { ThemeProvider }  from '@ui/theme'

import { query }          from '../useData.js'
import Catalog            from '../index.js'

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

it('renders the Catalog fragment', (t) => {
  const fragment = renderFragment(t,
        <MockedProvider mocks={mocks} addTypename={false}>
          <ThemeProvider>
            <Catalog />
          </ThemeProvider>
        </MockedProvider>
      )

  assertFragmentSnapshot(fragment, new URL('./Catalog.snapshot.txt', import.meta.url))
})
