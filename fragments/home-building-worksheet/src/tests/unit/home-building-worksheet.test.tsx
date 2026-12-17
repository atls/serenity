import 'global-jsdom/register'
import '@serenity/ui/tests/resize'

import assert                        from 'node:assert/strict'
import { it }                        from 'node:test'

import { fireEvent }                 from '@testing-library/react'
import { render }                    from '@testing-library/react'
import { IntlProvider }              from 'react-intl'
import React                         from 'react'

import { ThemeProvider }             from '@ui/theme'

import HomeBuildingWorksheetFragment from '../../index.js'

type WorksheetChange = NonNullable<
  React.ComponentProps<typeof HomeBuildingWorksheetFragment>['onChange']
>

it('reports the selected foundation id and label and the numeric floor count', async (t) => {
  const onChange = t.mock.fn((value: Parameters<WorksheetChange>[0]) => structuredClone(value))
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru'>
      <ThemeProvider>
        <HomeBuildingWorksheetFragment
          id='354c5f69-5308-4847-bb62-7c6a022d2c16'
          value={{}}
          onChange={onChange}
        />
      </ThemeProvider>
    </IntlProvider>
  )
  t.after(view.unmount)

  const [, foundation, , floors] = view.getAllByRole('combobox')
  fireEvent.mouseDown(foundation)
  fireEvent.click(await view.findByText('Свайный', { selector: '.rc-select-item-option-content' }))

  assert.deepEqual(onChange.mock.calls.at(-1)?.result?.foundationType, {
    id: 'pile',
    name: 'Свайный',
  })

  fireEvent.mouseDown(floors)
  fireEvent.click(await view.findByText('2', { selector: '.rc-select-item-option-content' }))

  assert.equal(onChange.mock.calls.at(-1)?.result?.floorsNumber, 2)
})
