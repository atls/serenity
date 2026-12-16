import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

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
import { renderToStaticMarkup }   from 'react-dom/server'
import { useIntl }                from 'react-intl'
import React                      from 'react'

import { ProjectRepliesDocument } from '@serenity/api/serenity/public'
import { ThemeProvider }          from '@ui/theme'
import { assertFragmentSnapshot } from '@testing/fragment-dom'
import { renderFragment }         from '@testing/fragment-dom'

const { ReplyAccess, ProjectReplies } = await import('../../index.js')
const { ProjectReply } = await import('../../view.js')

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
              me: { id: 'test-user', profile: { type: 'specialist', photo: null }, replies: [] },
            },
          })
          observer.complete()
        })
    ),
  })
  t.after(() => {
    client.stop()
  })
  const login = t.mock.fn()
  const register = t.mock.fn()
  const page = (user: string | null) => (
    <ApolloProvider client={client}>
      <SessionProvider value={user}>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <ThemeProvider>
            <ReplyAccess.Provider value={{ onLogin: login, onRegistration: register }}>
              <ProjectReplies id='project-1' status='published' />
            </ReplyAccess.Provider>
          </ThemeProvider>
        </IntlProvider>
      </SessionProvider>
    </ApolloProvider>
  )
  const view = render(page(null))
  t.after(view.unmount)
  fireEvent.click(view.getByRole('button', { name: 'Зарегистрировать аккаунт' }))
  assert.equal(register.mock.callCount(), 1)
  fireEvent.click(view.getByRole('button', { name: 'Войти' }))
  assert.equal(login.mock.callCount(), 1)
  assert.deepEqual(requests, [])
  view.rerender(page('test-user'))
  assert.ok(await view.findByRole('button', { name: 'Откликнуться' }))
  assert.deepEqual(requests, [{ name: 'ProjectReplies', variables: { projectId: 'project-1' } }])
})

it('uses the first render of the signed-in project without replacing a preloaded reply with the form', (t) => {
  const client = new ApolloClient({ cache: new InMemoryCache(), link: ApolloLink.empty() })
  t.after(() => {
    client.stop()
  })
  const author = { photo: null, personalInformation: { firstName: 'Test', lastName: 'Specialist' } }
  const messages = [{ id: 'one', content: 'Already sent', author, member: null }]
  const reply = { id: 'reply', status: 'new', discussion: { id: 'thread', messages } }
  client.writeQuery({
    query: ProjectRepliesDocument,
    variables: { projectId: 'order' },
    data: {
      me: { id: 'specialist', profile: { type: 'specialist', photo: null }, replies: [reply] },
    },
  })
  const page = (user: string) =>
    renderToStaticMarkup(
      <ApolloProvider client={client}>
        <SessionProvider value={user}>
          <IntlProvider locale='ru' defaultLocale='ru'>
            <ThemeProvider>
              <ProjectReplies id='order' status='published' />
            </ThemeProvider>
          </IntlProvider>
        </SessionProvider>
      </ApolloProvider>
    )
  const owner = page('specialist')
  assert.ok(owner.includes('Already sent'))
  assert.ok(!owner.includes('Откликнуться'))
  assert.ok(!page('someone-else').includes('Already sent'))
  client.writeQuery({
    query: ProjectRepliesDocument,
    variables: { projectId: 'order' },
    data: { me: { id: 'specialist', profile: { type: 'specialist', photo: null }, replies: [] } },
  })
  assert.match(page('specialist'), /<textarea[^>]* disabled=""/)
})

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

  await assertFragmentSnapshot(fragment, new URL('../fixtures/view.snapshot.txt', import.meta.url))
})

it('invokes reply actions without passing the DOM click event to the mutation', (t) => {
  const accept = t.mock.fn(async () => ({ data: undefined }))
  const reject = t.mock.fn(async () => ({ data: undefined }))
  const save = t.mock.fn(async () => undefined)
  const showReply = (replies: ComponentProps<typeof ProjectReply>['replies']) => {
    const Reply = () => (
      <ProjectReply
        intl={useIntl()}
        profile={{ type: 'specialist' }}
        status='published'
        message='Available'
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

it('only submits a non-empty first message on a published project and keeps it for retry', async (t) => {
  const attempts: Array<unknown> = []
  const content = 'Available this week'
  const author = { photo: null, personalInformation: { firstName: 'Test', lastName: 'Specialist' } }
  const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: new ApolloLink(
      (operation) =>
        new Observable((observer) => {
          if (operation.operationName === 'ProjectReplies') {
            observer.next({
              data: {
                me: { id: 'specialist', profile: { type: 'specialist', photo: null }, replies: [] },
              },
            })
            observer.complete()
            return undefined
          }
          attempts.push(operation.variables)
          const result =
            attempts.length === 1
              ? null
              : {
                  id: 'reply',
                  discussion: { id: 'thread', messages: [{ id: 'message', content, author }] },
                }
          const timer = setTimeout(() => {
            observer.next({ data: { addProjectReply: { result } } })
            observer.complete()
          }, 30)
          return () => {
            clearTimeout(timer)
          }
        })
    ),
  })
  t.after(() => {
    client.stop()
  })
  const page = (status: string) => (
    <ApolloProvider client={client}>
      <SessionProvider value='specialist'>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <ThemeProvider>
            <ProjectReplies id='order' status={status} />
          </ThemeProvider>
        </IntlProvider>
      </SessionProvider>
    </ApolloProvider>
  )
  const view = render(page('selected'))
  t.after(view.unmount)
  await view.findByText('Ваш отклик')
  const button = { name: 'Откликнуться' }
  assert.ok(!view.queryByRole('button', button))
  view.rerender(page('published'))
  const submit = view.getByRole('button', button)
  const field = view.getByRole('textbox')
  fireEvent.change(field, { target: { value: '   ' } })
  assert.ok(submit.hasAttribute('disabled'))
  fireEvent.click(submit)
  assert.deepEqual(attempts, [])
  const typed = `  ${content}  `
  fireEvent.change(field, { target: { value: typed } })
  fireEvent.click(submit)
  fireEvent.click(submit)
  assert.ok(submit.hasAttribute('disabled'))
  assert.ok(await view.findByRole('alert'))
  assert.ok('value' in field)
  assert.equal(field.value, typed)
  assert.deepEqual(attempts, [{ input: { projectId: 'order', message: content } }])
  fireEvent.click(submit)
  assert.ok(await view.findByText(content, { selector: ':not(textarea)' }))
  assert.ok(!view.queryByRole('button', button))
  assert.ok(!view.queryByRole('alert'))
  assert.equal(attempts.length, 2)
})
