import 'global-jsdom/register'
import '@serenity/ui/tests/resize'

import type { CeilingsWorksheetValue } from '../../index.js'

import assert                          from 'node:assert/strict'
import { it }                          from 'node:test'

import { fireEvent }                   from '@testing-library/react'
import { render }                      from '@testing-library/react'
import { IntlProvider }                from 'react-intl'
import React                           from 'react'

import { ThemeProvider }               from '@ui/theme'

import CeilingsWorksheetFragment       from '../../index.js'

it('enables ceiling materials after selecting a group and reports the selected material', async (t) => {
  const onChange = t.mock.fn((value: CeilingsWorksheetValue) => ({ ...value.ceilingType }))
  const worksheet = (value: Partial<CeilingsWorksheetValue>) => (
    <IntlProvider locale='ru' defaultLocale='ru'>
      <ThemeProvider>
        <CeilingsWorksheetFragment
          id='2abd818f-cae3-4941-97dd-a1187fc47cdd'
          value={value}
          onChange={onChange}
        />
      </ThemeProvider>
    </IntlProvider>
  )
  const view = render(worksheet({}))
  t.after(view.unmount)
  const [group, material] = view.getAllByRole('combobox')
  assert.ok(material instanceof HTMLInputElement)
  assert.equal(material.disabled, true)
  fireEvent.mouseDown(group)
  fireEvent.click(
    await view.findByText('Натяжной потолок', { selector: '.rc-select-item-option-content' })
  )
  const ceilingType = onChange.mock.calls.at(-1)?.result
  assert.deepEqual(ceilingType, { group: 'stretch', type: undefined })

  view.rerender(worksheet({ ceilingType }))
  assert.equal(material.disabled, false)
  fireEvent.mouseDown(material)
  fireEvent.click(await view.findByText('Тканевые', { selector: '.rc-select-item-option-content' }))
  assert.deepEqual(onChange.mock.calls.at(-1)?.result, { group: 'stretch', type: 'stretchFabric' })
})
