import 'global-jsdom/register'
import assert               from 'node:assert/strict'
import { it }               from 'node:test'

import { render }           from '@testing-library/react'
import { IntlProvider }     from 'react-intl'
import { useIntl }          from 'react-intl'
import React                from 'react'

import { ThemeProvider }    from '@ui/theme'

import { WeldingWorksheet } from '../../WeldingWorksheet.js'

const ignoreChange = () => undefined

const TestComponent = () => {
  const intl = useIntl()

  return (
    <WeldingWorksheet
      intl={intl}
      onChangeNeedToWeld={ignoreChange}
      onChangeWhereToWeld={ignoreChange}
      onChangeTask={ignoreChange}
      onChangeProjectStage={ignoreChange}
      onChangeRequireAdditionally={ignoreChange}
    />
  )
}

it('renders the Welding worksheet', (t) => {
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    </IntlProvider>
  )
  t.after(view.unmount)

  assert.ok(view.getByText('Металлические конструкции'))
})
