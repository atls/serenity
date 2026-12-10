import '@testing/fragment-dom'

import assert             from 'node:assert/strict'
import { it }             from 'node:test'

import { MockedProvider } from '@apollo/client/testing/index.js'
import { fireEvent }      from '@testing-library/react'
import { render }         from '@testing-library/react'
import { waitFor }        from '@testing-library/react'
import { IntlProvider }   from 'react-intl'
import { useIntl }        from 'react-intl'
import React              from 'react'

import { ThemeProvider }  from '@ui/theme'

import { Main }           from '../Main.js'
import { query }          from '../useData.js'
import { useData }        from '../useData.js'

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
  fireEvent.change(input, { target: { value: 'Rep' } })
  await waitFor(() => {
    assert.equal(search.mock.calls.at(-1)?.arguments[0], 'Rep')
  })
  fireEvent.keyDown(input, { key: 'Enter', keyCode: 13 })
  assert.equal(submit.mock.calls.at(-1)?.arguments[0], 'Rep')
  fireEvent.change(input, { target: { value: 'Re' } })
  fireEvent.click(await view.findByText('Repair', { selector: '.rc-select-item-option-content' }))
  assert.equal(select.mock.calls.at(-1)?.arguments[0], 'repairs')
})
