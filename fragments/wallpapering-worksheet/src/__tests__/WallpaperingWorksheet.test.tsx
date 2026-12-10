import '@testing/fragment-dom'

import { it }                     from 'node:test'

import { IntlProvider }           from 'react-intl'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { ThemeProvider }          from '@ui/theme'
import { assertFragmentSnapshot } from '@testing/fragment-dom'
import { renderFragment }         from '@testing/fragment-dom'

import { WallpaperingWorksheet }  from '../WallpaperingWorksheet.js'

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

it('renders the Wallpapering worksheet', async (t) => {
  const fragment = renderFragment(
    t,
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    </IntlProvider>
  )

  await assertFragmentSnapshot(
    fragment,
    new URL('./WallpaperingWorksheet.snapshot.txt', import.meta.url)
  )
})
