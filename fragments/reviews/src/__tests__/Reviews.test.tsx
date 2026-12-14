import '@testing/fragment-dom'

import { it }                     from 'node:test'

import React                      from 'react'

import { ThemeProvider }          from '@ui/theme'
import { assertFragmentSnapshot } from '@testing/fragment-dom'
import { renderFragment }         from '@testing/fragment-dom'

import { Reviews }                from '../Reviews.js'

it('renders the Reviews', async (t) => {
  const fragment = renderFragment(
    t,
    <ThemeProvider>
      <Reviews />
    </ThemeProvider>
  )

  await assertFragmentSnapshot(fragment, new URL('./Reviews.snapshot.txt', import.meta.url))
})
