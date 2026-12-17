import 'global-jsdom/register'
import '@serenity/ui/tests/resize'

import assert              from 'node:assert/strict'
import { it }              from 'node:test'

import { fireEvent }       from '@testing-library/react'
import { render }          from '@testing-library/react'
import React               from 'react'

import { DropdownTrigger } from '../../DropdownTrigger.js'

it('opens a clickable menu, dismisses it on outside press and opens it again', async (t) => {
  const settings = t.mock.fn()
  const logout = t.mock.fn()
  const view = render(
    <DropdownTrigger
      menu={
        <div>
          <button type='button' onClick={settings}>
            Settings
          </button>
          <button type='button' onClick={logout}>
            Sign out
          </button>
        </div>
      }
    >
      <span>Profile</span>
    </DropdownTrigger>
  )
  t.after(view.unmount)

  assert.equal(view.queryByText('Settings'), null)
  fireEvent.click(view.getByText('Profile'))
  fireEvent.click(await view.findByRole('button', { name: 'Settings' }))
  assert.equal(settings.mock.callCount(), 1)

  fireEvent.pointerDown(document.body)
  fireEvent.mouseDown(document.body)
  assert.equal(view.queryByText('Settings'), null)

  fireEvent.click(view.getByText('Profile'))
  fireEvent.click(await view.findByRole('button', { name: 'Sign out' }))
  assert.equal(logout.mock.callCount(), 1)
})
