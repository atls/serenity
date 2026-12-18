import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'
import assert            from 'node:assert/strict'
import { it }            from 'node:test'

import { render }        from '@testing-library/react'
import { IntlProvider }  from 'react-intl'
import { act }           from 'react'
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
  const originalWidth = window.innerWidth
  window.innerWidth = 390
  t.after(() => {
    window.innerWidth = originalWidth
  })
  const view = render(
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <ThemeProvider>
        <Portfolio
          works={[{ name: 'Gallery', images: [{ id: 'one', url: '/gallery-one.png' }] }]}
        />
      </ThemeProvider>
    </IntlProvider>
  )
  t.after(view.unmount)

  act(() => {
    view.getByRole('button', { name: 'Gallery' }).click()
  })
  const image = document.querySelector('img[src="/gallery-one.png"]')
  const track = image?.parentElement?.parentElement
  const screen = track?.parentElement
  assert.ok(track && screen)
  Object.defineProperty(track, 'clientWidth', { value: 900 })
  Object.defineProperty(screen, 'clientWidth', { value: 300 })
  act(() => {
    window.dispatchEvent(new window.Event('resize'))
  })

  const touch = (type: 'touchend' | 'touchmove' | 'touchstart', clientX: number) => {
    const event = new window.Event(type, { bubbles: true, cancelable: true })
    Object.defineProperty(event, 'changedTouches', { value: [{ clientX, clientY: 0 }] })
    Object.defineProperty(event, 'touches', {
      value: type === 'touchend' ? [] : [{ clientX, clientY: 0 }],
    })
    act(() => {
      track.dispatchEvent(event)
    })
  }

  touch('touchstart', 100)
  touch('touchmove', 70)
  assert.equal(track.style.left, '-60px')
  touch('touchmove', 50)
  assert.equal(track.style.left, '-100px')
  touch('touchmove', 60)
  assert.equal(track.style.left, '-80px')
  touch('touchend', 60)
  touch('touchstart', 100)
  touch('touchmove', 80)
  assert.equal(track.style.left, '-120px')
})
