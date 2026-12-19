import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'

import type { TestContext } from 'node:test'

import assert               from 'node:assert/strict'
import { it }               from 'node:test'

import { fireEvent }        from '@testing-library/react'
import { render }           from '@testing-library/react'
import { waitFor }          from '@testing-library/react'
import { IntlProvider }     from 'react-intl'
import React                from 'react'

import { Navigation }       from '@serenity/ui/tests/navigation'

const { SearchFragment } = await import('../../fragment.js')
const { ThemeSwitch } = await import('@serenity/ui/theme-switch')

function renderSearch(t: TestContext) {
  const routes: Array<string> = []
  const view = render(
    <Navigation url='/' routes={routes}>
      <IntlProvider locale='ru' defaultLocale='ru'>
        <SearchFragment />
        <ThemeSwitch />
      </IntlProvider>
    </Navigation>
  )
  t.after(view.unmount)
  const input = view.getByRole('searchbox')
  return { view, input, routes }
}

it('allows switching themes after focusing an empty search without opening a list', (t) => {
  const originalEvent = globalThis.Event
  globalThis.Event = window.Event
  t.after(() => {
    globalThis.Event = originalEvent
    delete document.documentElement.dataset.theme
  })
  const { view, input, routes } = renderSearch(t)
  input.focus()
  fireEvent.click(input)
  assert.equal(document.activeElement, input)
  assert.equal(view.queryByRole('combobox'), null)
  assert.equal(view.queryByRole('listbox', { hidden: true }), null)
  assert.equal(input.hasAttribute('aria-activedescendant'), false)
  const toggle = view.getByRole('button', { pressed: false })
  toggle.focus()
  fireEvent.click(toggle)
  assert.equal(view.getByRole('button', { pressed: true }), toggle)
  assert.equal(document.activeElement, toggle)
  assert.deepEqual(routes, [])
})

it('does not submit when Enter confirms text composition', (t) => {
  const { input, routes } = renderSearch(t)
  fireEvent.keyDown(input, { key: 'Enter', isComposing: true })
  assert.deepEqual(routes, [])
})

for (const submit of ['Enter', 'button']) {
  it(`opens specialists once with the complete free text via ${submit}`, async (t) => {
    const { view, input, routes } = renderSearch(t)
    const text = 'Сварка & монтаж + #'
    fireEvent.change(input, { target: { value: text } })
    assert.equal(view.getByDisplayValue(text), input)
    assert.equal(view.queryByText(text, { ignore: '[aria-live]' }), null)
    if (submit === 'Enter') {
      fireEvent.keyDown(input, { key: 'Enter', keyCode: 13 })
    } else {
      fireEvent.click(view.getByRole('button', { name: 'Что или кого вы ищете?' }))
    }
    await waitFor(() => {
      assert.equal(routes.length, 1)
    })
    const url = new URL(routes[0], 'https://example.test')
    assert.equal(url.pathname, '/specialists')
    assert.deepEqual([...url.searchParams], [['q', text]])
  })
}
