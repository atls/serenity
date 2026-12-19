import 'global-jsdom/register'
import '@serenity/ui/tests/resize'
import '@serenity/ui/tests/hyperion'

import type { TestContext }            from 'node:test'

import assert                          from 'node:assert/strict'
import { it }                          from 'node:test'

import { MockedProvider }              from '@apollo/client/testing/react'
import { fireEvent }                   from '@testing-library/react'
import { render }                      from '@testing-library/react'
import { waitFor }                     from '@testing-library/react'
import { IntlProvider }                from 'react-intl'
import React                           from 'react'

import { Navigation }                  from '@serenity/ui/tests/navigation'
import { CategoriesDocument as query } from '@serenity/api/serenity/public'

const { SearchFragment } = await import('../../fragment.js')

function renderSearch(t: TestContext) {
  const routes: Array<string> = []
  const categories = {
    request: { query },
    result: { data: { categories: { rows: [{ id: 'repairs', name: 'Repair' }] } } },
  }
  const view = render(
    <Navigation url='/' routes={routes}>
      <MockedProvider mocks={[categories]}>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <SearchFragment />
        </IntlProvider>
      </MockedProvider>
    </Navigation>
  )
  t.after(view.unmount)
  const input = view.getByRole('combobox')
  return { view, input, routes }
}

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
      fireEvent.click(view.getByRole('button'))
    }
    await waitFor(() => {
      assert.equal(routes.length, 1)
    })
    const url = new URL(routes[0], 'https://example.test')
    assert.equal(url.pathname, '/specialists')
    assert.deepEqual([...url.searchParams], [['q', text]])
  })
}

for (const select of ['mouse', 'keyboard']) {
  it(`opens the suggested category without a second free-text search via ${select}`, async (t) => {
    const { view, input, routes } = renderSearch(t)
    fireEvent.change(input, { target: { value: 'Rep' } })
    const option = await view.findByText('Repair')
    if (select === 'mouse') {
      fireEvent.click(option)
    } else {
      fireEvent.keyDown(input, { key: 'ArrowDown', keyCode: 40 })
      fireEvent.keyDown(input, { key: 'Enter', keyCode: 13 })
    }
    await waitFor(() => {
      assert.deepEqual(routes, ['/specialists?catId=repairs'])
    })
  })
}
