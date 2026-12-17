import 'global-jsdom/register'
import assert            from 'node:assert/strict'
import { it }            from 'node:test'

import { render }        from '@testing-library/react'
import React             from 'react'

import { ThemeProvider } from '@ui/theme'

import { Reviews }       from '../../Reviews.js'

it('renders the Reviews', (t) => {
  const view = render(
    <ThemeProvider>
      <Reviews />
    </ThemeProvider>
  )
  t.after(view.unmount)

  assert.equal(view.container.textContent, '')
})
