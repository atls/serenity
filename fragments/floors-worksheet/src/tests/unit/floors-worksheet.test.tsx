import 'global-jsdom/register'
import assert              from 'node:assert/strict'
import { it }              from 'node:test'

import { render }          from '@testing-library/react'
import { IntlProvider }    from 'react-intl'
import { useIntl }         from 'react-intl'
import React               from 'react'

import { ThemeProvider }   from '@ui/theme'

import { FloorsWorksheet } from '../../FloorsWorksheet.js'

const ignoreChange = () => undefined

const TestComponent = () => {
  const intl = useIntl()

  return (
    <FloorsWorksheet
      intl={intl}
      onChangeFloorArea={ignoreChange}
      onChangeTypeOfFlooring={ignoreChange}
      onChangeFoundationPreparation={ignoreChange}
      onChangeAdditionalWork={ignoreChange}
    />
  )
}

it('renders the Floors worksheet', (t) => {
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    </IntlProvider>
  )
  t.after(view.unmount)

  assert.match(view.container.textContent, /Площадь пола/)
  assert.ok(view.getAllByPlaceholderText('Введите').length)
})
