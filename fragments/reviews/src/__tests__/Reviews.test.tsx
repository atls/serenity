import { it } from 'node:test'
import { assertFragmentSnapshot, renderFragment } from '@testing/fragment-dom'
import React             from 'react'

import { ThemeProvider } from '@ui/theme'

import { Reviews }       from '../Reviews.js'

it('renders the Reviews', (t) => {
  const fragment = renderFragment(t,
        <ThemeProvider>
          <Reviews />
        </ThemeProvider>
      )

  assertFragmentSnapshot(fragment, new URL('./Reviews.snapshot.txt', import.meta.url))
})
