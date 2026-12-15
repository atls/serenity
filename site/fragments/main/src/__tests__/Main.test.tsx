import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert             from 'node:assert/strict'
import { it }             from 'node:test'

import { MockedProvider } from '@apollo/client/testing/react'
import { fireEvent }      from '@testing-library/react'
import { render }         from '@testing-library/react'
import { waitFor }        from '@testing-library/react'
import { IntlProvider }   from 'react-intl'
import { useIntl }        from 'react-intl'
import React              from 'react'

import { ThemeProvider }  from '@ui/theme'

import { query }          from '../useData.js'
import { useData }        from '../useData.js'

const { Main } = await import('../Main.js')

const categoryResponse = {
  request: { query },
  result: {
    data: {
      categories: {
        __typename: 'CategoriesList',
        rows: [{ __typename: 'Category', id: 'repairs', name: 'Repair' }],
      },
    },
  },
}

it('searches after typing, submits free text and selects a suggested category', async (t) => {
  const search = t.mock.fn()
  const submit = t.mock.fn()
  const select = t.mock.fn()
  const TestComponent = () => (
    <Main
      intl={useIntl()}
      data={useData()}
      onChangeSearch={search}
      onSelectValue={submit}
      onSelectOption={select}
    />
  )
  const view = render(
    <MockedProvider mocks={[categoryResponse]}>
      <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      </IntlProvider>
    </MockedProvider>
  )
  t.after(view.unmount)
  const input = view.getByRole('combobox')
  fireEvent.change(input, { target: { value: 'монтаж пола' } })
  assert.equal(view.getByDisplayValue('монтаж пола'), input)
  assert.equal(view.queryByText('монтаж пола', { ignore: '[aria-live]' }), null)
  fireEvent.change(input, { target: { value: 'Rep' } })
  await waitFor(() => {
    assert.equal(search.mock.calls.at(-1)?.arguments[0], 'Rep')
  })
  assert.ok(await view.findByText('Repair'))
  fireEvent.change(input, { target: { value: 'Сварка & монтаж' } })
  await waitFor(() => {
    assert.equal(input.getAttribute('aria-expanded'), 'false')
  })
  fireEvent.keyDown(input, { key: 'Enter', keyCode: 13 })
  assert.equal(submit.mock.calls.at(-1)?.arguments[0], 'Сварка & монтаж')
  fireEvent.change(input, { target: { value: 'Re' } })
  await waitFor(() => {
    assert.equal(input.getAttribute('aria-expanded'), 'true')
  })
  fireEvent.click(await view.findByText('Repair'))
  assert.equal(select.mock.calls.at(-1)?.arguments[0], 'repairs')
  assert.equal(submit.mock.callCount(), 1)
  fireEvent.keyUp(input, { key: 'Enter', keyCode: 13, which: 13 })
  fireEvent.change(input, { target: { value: 'Rep' } })
  fireEvent.keyDown(input, { key: 'ArrowDown', keyCode: 40, which: 40 })
  fireEvent.keyDown(input, { key: 'Enter', keyCode: 13, which: 13 })
  assert.equal(submit.mock.callCount(), 1)
  assert.equal(select.mock.callCount(), 2)
})
