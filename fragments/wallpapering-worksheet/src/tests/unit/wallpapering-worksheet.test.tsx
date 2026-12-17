import 'global-jsdom/register'
import assert                    from 'node:assert/strict'
import { it }                    from 'node:test'

import { render }                from '@testing-library/react'
import { IntlProvider }          from 'react-intl'
import { useIntl }               from 'react-intl'
import React                     from 'react'

import { ThemeProvider }         from '@ui/theme'

import { WallpaperingWorksheet } from '../../WallpaperingWorksheet.js'

const ignoreChange = () => undefined

const TestComponent = () => {
  const intl = useIntl()

  return (
    <WallpaperingWorksheet
      intl={intl}
      onChangeSurfaceArea={ignoreChange}
      onChangeWallpaperType={ignoreChange}
      onChangePreparingWalls={ignoreChange}
      onChangeAdditionalWork={ignoreChange}
    />
  )
}

it('renders the Wallpapering worksheet', (t) => {
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    </IntlProvider>
  )
  t.after(view.unmount)

  assert.match(view.container.textContent, /Площадь поверхности/)
  assert.ok(view.getAllByPlaceholderText('Введите').length)
})
