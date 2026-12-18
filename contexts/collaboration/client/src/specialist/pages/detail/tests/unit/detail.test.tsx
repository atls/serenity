import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'
import assert            from 'node:assert/strict'
import { it }            from 'node:test'

import { render }        from '@testing-library/react'
import { fireEvent }     from '@testing-library/react'
import { IntlProvider }  from 'react-intl'
import React             from 'react'

import { ThemeProvider } from '@ui/theme'

const { Summary } = await import('../../fragments/summary/fragment.js')
const { Portfolio } = await import('../../fragments/portfolio/fragment.js')
it('renders the Specialists detail', (t) => {
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <ThemeProvider>
        <Summary />
      </ThemeProvider>
    </IntlProvider>
  )
  t.after(view.unmount)

  assert.match(view.container.textContent, /Выполнено проектов/)
})

it('tracks and reverses a gallery swipe relative to where the gesture began', (t) => {
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <ThemeProvider>
        <Portfolio
          works={[
            {
              name: 'Gallery',
              images: [
                { id: 'one', url: '/gallery-one.png' },
                { id: 'two', url: '/gallery-two.png' },
              ],
            },
          ]}
        />
      </ThemeProvider>
    </IntlProvider>
  )
  t.after(view.unmount)

  fireEvent.click(view.getAllByRole('button', { name: 'Gallery' })[0])
  const dialog = view.getByRole('dialog')
  const swipe = (from: number, to: number) => {
    fireEvent.touchStart(dialog, { touches: [{ clientX: from, clientY: 0 }] })
    fireEvent.touchEnd(dialog, { changedTouches: [{ clientX: to, clientY: 0 }] })
  }
  swipe(100, 50)
  assert.match(view.getByRole('img').style.backgroundImage, /gallery-two/)
  swipe(50, 100)
  assert.match(view.getByRole('img').style.backgroundImage, /gallery-one/)
  fireEvent.keyDown(dialog, { key: 'Escape' })
})
