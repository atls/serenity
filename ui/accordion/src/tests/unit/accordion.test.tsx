import 'global-jsdom/register'

import assert            from 'node:assert/strict'
import { it }            from 'node:test'

import { fireEvent }     from '@testing-library/react'
import { render }        from '@testing-library/react'
import React             from 'react'

import { ThemeProvider } from '@ui/theme'

import { Accordion }     from '../../index.js'

it('renders closed, exposes its options on click and hides them again', (t) => {
  const view = render(
    <ThemeProvider>
      <Accordion title='Building'>
        <button type='button'>Foundation</button>
      </Accordion>
    </ThemeProvider>
  )
  t.after(view.unmount)
  const category = view.getByText('Building')
  const option = { name: 'Foundation' }

  assert.equal(view.queryByRole('button', option), null)
  fireEvent.click(category)
  assert.equal(view.getByRole('button', option).isConnected, true)
  fireEvent.click(category)
  assert.equal(view.queryByRole('button', option), null)
})
