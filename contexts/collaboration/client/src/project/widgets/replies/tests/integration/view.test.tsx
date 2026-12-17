import '@testing/fragment-dom'

import type { ComponentProps }    from 'react'

import assert                     from 'node:assert/strict'
import { it }                     from 'node:test'

import { ApolloClient }           from '@apollo/client'
import { ApolloLink }             from '@apollo/client'
import { InMemoryCache }          from '@apollo/client'
import { Observable }             from '@apollo/client'
import { ApolloProvider }         from '@apollo/client/react'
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

import { ProjectReplies }         from '../../index.js'
import { ProjectReply }           from '../../view.js'

const SessionProvider = UserContext.Provider as React.Provider<string | null>

it('requests replies for the open project only after sign-in', async (t) => {
  const requests: Array<{ name: string | undefined; variables: unknown }> = []
  const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: new ApolloLink(
      (operation) =>
        new Observable((observer) => {
          requests.push({ name: operation.operationName, variables: operation.variables })
          observer.next({
            data: {
              me: {
                id: 'test-user',
                __typename: 'User',
                profile: { type: 'specialist', photo: null },
                replies: [],
              },
            },
          })
          observer.complete()
        })
    ),
  })
  t.after(() => {
    client.stop()
  })
  const login = 'https://accounts.example.test/login'
  const register = 'https://accounts.example.test/registration'
  const page = (user: string | null) => (
    <ApolloProvider client={client}>
      <SessionProvider value={user}>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <ThemeProvider>
            <ProjectReplies
              id='project-1'
              loginUrl={login}
              registrationUrl={register}
              onOpenSpecialist={t.mock.fn()}
            />
          </ThemeProvider>
        </IntlProvider>
      </SessionProvider>
    </ApolloProvider>
  )
  const view = render(page(null))
  t.after(view.unmount)
  assert.equal(
    view.getByRole('link', { name: 'Зарегистрировать аккаунт' }).getAttribute('href'),
    register
  )
  assert.equal(view.getByRole('link', { name: 'Войти' }).getAttribute('href'), login)
  assert.deepEqual(requests, [])
  view.rerender(page('test-user'))
  assert.ok(await view.findByRole('button', { name: 'Откликнуться' }))
  assert.deepEqual(requests, [{ name: 'ProjectReplies', variables: { projectId: 'project-1' } }])
})

const TestComponent = () => {
  const intl = useIntl()

  return <ProjectReply intl={intl} registrationUrl='/registration' loginUrl='/login' />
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

  await assertFragmentSnapshot(fragment, new URL('../fixtures/view.snapshot.txt', import.meta.url))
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
      <SessionProvider value='test-user'>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <ThemeProvider>
            <Reply />
          </ThemeProvider>
        </IntlProvider>
      </SessionProvider>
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
