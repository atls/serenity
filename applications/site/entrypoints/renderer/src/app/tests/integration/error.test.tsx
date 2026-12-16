import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { fireEvent }    from '@testing-library/react'
import { render }       from '@testing-library/react'
import { IntlProvider } from 'react-intl'
import React            from 'react'

const { default: ErrorPage } = await import('../../error.js')

it('offers one retry in the active locale after a server error', (t) => {
  const retry = t.mock.fn()
  const error = Object.assign(new Error(), { digest: 'reported' })
  const view = render(
    <IntlProvider
      locale='ru'
      messages={{ 'site.error.title': 'Ошибка', 'site.error.retry': 'Ещё раз' }}
    >
      <ErrorPage error={error} retry={retry} />
    </IntlProvider>
  )
  t.after(view.unmount)
  assert.ok(view.getByRole('alert').contains(view.getByRole('heading', { name: 'Ошибка' })))
  fireEvent.click(view.getByRole('button', { name: 'Ещё раз' }))
  assert.equal(retry.mock.callCount(), 1)
})
