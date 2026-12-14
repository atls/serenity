import '@testing/fragment-dom'

import assert                     from 'node:assert/strict'
import { it }                     from 'node:test'

import { IntlProvider }           from 'react-intl'
import { act }                    from 'react'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { ThemeProvider }          from '@ui/theme'
import { assertFragmentSnapshot } from '@testing/fragment-dom'
import { renderFragment }         from '@testing/fragment-dom'

import { SpecialistsDetail }      from '../SpecialistsDetail.js'

const TestComponent = ({ gallery = false }: { gallery?: boolean }) => {
  const intl = useIntl()

  return (
    <SpecialistsDetail
      intl={intl}
      visible={gallery}
      images={gallery ? [{ id: 'one', url: '/gallery-one.png' }] : []}
    />
  )
}

it('renders the Specialists detail', async (t) => {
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
    new URL('./SpecialistsDetail.snapshot.txt', import.meta.url)
  )
})

it('tracks and reverses a gallery swipe relative to where the gesture began', (t) => {
  const originalWidth = window.innerWidth
  window.innerWidth = 390
  t.after(() => {
    window.innerWidth = originalWidth
  })
  renderFragment(
    t,
    <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
      <ThemeProvider>
        <TestComponent gallery />
      </ThemeProvider>
    </IntlProvider>
  )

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
