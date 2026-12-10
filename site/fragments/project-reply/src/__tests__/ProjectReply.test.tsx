import '@testing/fragment-dom'

import type { ComponentProps }    from 'react'

import assert                     from 'node:assert/strict'
import { it }                     from 'node:test'

import { MockedProvider }         from '@apollo/client/testing/react'
import { UserContext }            from '@atls/react-user'
import { fireEvent }              from '@testing-library/react'
import { render }                 from '@testing-library/react'
import { IntlProvider }           from 'react-intl'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { ThemeProvider }          from '@ui/theme'
import { assertFragmentSnapshot } from '@testing/fragment-dom'
import { renderFragment }         from '@testing/fragment-dom'

import { ProjectReply }           from '../ProjectReply.js'

const TestComponent = () => {
  const intl = useIntl()

  return <ProjectReply intl={intl} />
}

it('renders the Project reply', async (t) => {
  const fragment = renderFragment(
    t,
    <MockedProvider mocks={[]}>
      <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      </IntlProvider>
    </MockedProvider>
  )

  await assertFragmentSnapshot(fragment, new URL('./ProjectReply.snapshot.txt', import.meta.url))
})

it('invokes reply actions without passing the DOM click event to the mutation', (t) => {
  const accept = t.mock.fn(async () => ({ data: undefined }))
  const reject = t.mock.fn(async () => ({ data: undefined }))
  const save = t.mock.fn(async () => ({ data: undefined }))
  const showReply = (replies: ComponentProps<typeof ProjectReply>['replies']) => {
    const Reply = () => (
      <ProjectReply
        intl={useIntl()}
        profile={{ type: 'specialist' }}
        replies={replies}
        onAcceptProject={accept}
        onRejectProject={reject}
        onSaveMessage={save}
      />
    )
    return (
      <UserContext.Provider value={{} as unknown as null}>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <ThemeProvider>
            <Reply />
          </ThemeProvider>
        </IntlProvider>
      </UserContext.Provider>
    )
  }
  const view = render(showReply([{ id: 'reply', status: 'chosen', discussion: { messages: [] } }]))
  t.after(view.unmount)

  fireEvent.click(view.getByRole('button', { name: 'Начать сотрудничество' }))
  fireEvent.click(view.getByRole('button', { name: 'Отказаться' }))
  view.rerender(showReply([]))
  fireEvent.click(view.getByRole('button', { name: 'Откликнуться' }))

  for (const action of [accept, reject, save]) {
    assert.equal(action.mock.callCount(), 1)
    assert.deepEqual(action.mock.calls[0].arguments, [])
  }
})
