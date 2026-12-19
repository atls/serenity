import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'

import type { ComponentProps }     from 'react'

import assert                      from 'node:assert/strict'
import { it }                      from 'node:test'

import { ApolloClient }            from '@apollo/client'
import { ApolloLink }              from '@apollo/client'
import { InMemoryCache }           from '@apollo/client'
import { Observable }              from '@apollo/client'
import { ApolloProvider }          from '@apollo/client/react'
import { MockedProvider }          from '@apollo/client/testing/react'
import { UserContext }             from '@atls/react-user'
import { fireEvent }               from '@testing-library/react'
import { render }                  from '@testing-library/react'
import { IntlProvider }            from 'react-intl'
import { useIntl }                 from 'react-intl'
import React                       from 'react'

import { AddProjectReplyDocument } from '@serenity/api/serenity/public'
import { ProjectRepliesDocument }  from '@serenity/api/serenity/public'
import { AddReplyMessageDocument } from '@serenity/api/serenity/public'
import { Condition }               from '@ui/condition'

const { ProjectReplies } = await import('@collaboration/client/project/replies')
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
  const page = (user: string | null, status = 'published') => (
    <ApolloProvider client={client}>
      <SessionProvider value={user}>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <ProjectReplies
            id='project-1'
            status={status}
            loginUrl={login}
            registrationUrl={register}
          />
        </IntlProvider>
      </SessionProvider>
    </ApolloProvider>
  )
  const view = render(page(null))
  t.after(view.unmount)
  assert.equal(
    view.getByRole('link', { name: 'Зарегистрироваться' }).getAttribute('href'),
    register
  )
  assert.equal(view.getByRole('link', { name: 'Войти' }).getAttribute('href'), login)
  assert.deepEqual(requests, [])
  view.rerender(page('test-user'))
  assert.ok(await view.findByRole('button', { name: 'Откликнуться' }))
  for (const status of ['completed', 'selected', 'performed', 'draft']) {
    view.rerender(page('test-user', status))
    assert.equal(view.queryByRole('button', { name: 'Откликнуться' }), null)
  }
  view.rerender(page(null, 'completed'))
  assert.equal(view.queryByRole('link', { name: 'Войти' }), null)
  assert.deepEqual(requests, [{ name: 'ProjectReplies', variables: { projectId: 'project-1' } }])
})

it('reads the saved reply on returning to a project in the same session', async (t) => {
  const projectId = 'project'
  const message = 'Available'
  const request = { query: ProjectRepliesDocument, variables: { projectId } }
  const me = { __typename: 'User', id: 'viewer', profile: { type: 'specialist', photo: null } }
  const reply = {
    id: 'reply',
    status: 'new',
    discussion: {
      id: 'discussion',
      messages: [{ id: 'one', content: message, author: null, member: null }],
    },
  }
  const mocks = [
    { request, result: { data: { me: { ...me, replies: [] } } } },
    {
      request: { query: AddProjectReplyDocument, variables: { input: { projectId, message } } },
      result: { data: { addProjectReply: { errors: null, result: reply } } },
    },
    { request, result: { data: { me: { ...me, replies: [reply] } } } },
  ]
  const page = (open: boolean) => (
    <MockedProvider mocks={mocks}>
      <SessionProvider value={me.id}>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <Condition match={open}>
            <ProjectReplies id={projectId} status='published' />
          </Condition>
        </IntlProvider>
      </SessionProvider>
    </MockedProvider>
  )
  const view = render(page(true))
  t.after(view.unmount)
  fireEvent.change(await view.findByPlaceholderText('Введите ваше сообщение'), {
    target: { value: message },
  })
  fireEvent.click(view.getByRole('button', { name: 'Откликнуться' }))
  assert.ok(await view.findByText(message))
  view.rerender(page(false))
  view.rerender(page(true))
  assert.ok(await view.findByText(message))
  assert.equal(view.queryByRole('button', { name: 'Откликнуться' }), null)
})

const TestComponent = () => {
  const intl = useIntl()

  return (
    <ProjectReply
      status='published'
      intl={intl}
      registrationUrl='/registration'
      loginUrl='/login'
    />
  )
}

it('renders the Project reply', (t) => {
  const view = render(
    <MockedProvider mocks={[]}>
      <IntlProvider locale='ru' defaultLocale='ru' messages={{}}>
        <TestComponent />
      </IntlProvider>
    </MockedProvider>
  )
  t.after(view.unmount)

  assert.deepEqual(
    view.getAllByRole('link').map((link) => link.getAttribute('href')),
    ['/login', '/registration']
  )
})

it('invokes reply actions without passing the DOM click event to the mutation', (t) => {
  const accept = t.mock.fn(async () => ({ data: undefined }))
  const reject = t.mock.fn(async () => ({ data: undefined }))
  const save = t.mock.fn(async () => ({ data: undefined }))
  const showReply = (replies: ComponentProps<typeof ProjectReply>['replies']) => {
    const Reply = () => (
      <ProjectReply
        intl={useIntl()}
        status={replies?.length ? 'selected' : 'published'}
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
          <Reply />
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

it('shows incoming replies to the project owner and confirms the actual specialist', async (t) => {
  const incoming = ['one', 'two'].map((id) => ({
    id,
    status: 'new',
    discussion: {
      messages: [
        {
          id,
          content: `Offer ${id}`,
          author:
            id === 'one'
              ? { personalInformation: { firstName: 'Анна', lastName: 'Иванова' }, photo: null }
              : null,
        },
      ],
    },
  }))
  const failure = {
    request: {
      query: AddReplyMessageDocument,
      variables: { input: { replyId: 'two', message: 'test' } },
    },
    result: {
      data: { addReplyMessage: { result: null, errors: { message: 'invalid', replyId: null } } },
    },
  }
  const view = render(
    <MockedProvider mocks={[failure]}>
      <SessionProvider value='customer'>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <ProjectReplies
            id='project'
            status='published'
            incoming={incoming}
            loginUrl='/login'
            registrationUrl='/registration'
          />
        </IntlProvider>
      </SessionProvider>
    </MockedProvider>
  )
  t.after(view.unmount)
  assert.ok(await view.findByText('Offer one'))
  assert.equal(view.queryByText('Откликнуться'), null)
  assert.ok(view.getByText('Автор недоступен'))
  const select = view.getByRole('button', { name: 'Принять' })
  select.focus()
  fireEvent.click(select)
  const dialog = view.getByRole('dialog', { name: 'Выбор исполнителя' })
  assert.match(dialog.textContent, /Анна Иванова/)
  fireEvent.keyDown(dialog, { key: 'Escape' })
  assert.equal(document.activeElement, select)
  const inputs = view.getAllByPlaceholderText('Написать сообщение')
  fireEvent.change(inputs[1], { target: { value: 'test' } })
  fireEvent.keyDown(inputs[1], { key: 'Enter' })
  const alert = await view.findByRole('alert')
  assert.match(alert.textContent, /Не удалось отправить сообщение/)
  assert.ok(alert.parentElement?.textContent.includes('Offer two'))
  assert.ok(view.getByDisplayValue('test'))
})
it('keeps the first reply draft and shows a failed submission only to its author', async (t) => {
  const mocks = [
    {
      request: { query: ProjectRepliesDocument, variables: { projectId: 'project' } },
      result: {
        data: { me: { id: 'bob', profile: { type: 'specialist', photo: null }, replies: [] } },
      },
    },
    {
      request: {
        query: AddProjectReplyDocument,
        variables: { input: { projectId: 'project', message: 'draft' } },
      },
      result: {
        data: {
          addProjectReply: { errors: { message: 'invalid', projectId: null }, result: null },
        },
      },
    },
  ]
  const view = render(
    <MockedProvider mocks={mocks}>
      <SessionProvider value='bob'>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <ProjectReplies
            id='project'
            status='published'
            loginUrl='/login'
            registrationUrl='/registration'
          />
        </IntlProvider>
      </SessionProvider>
    </MockedProvider>
  )
  t.after(view.unmount)
  const draft = await view.findByPlaceholderText('Введите ваше сообщение')
  fireEvent.change(draft, { target: { value: 'draft' } })
  fireEvent.click(view.getByRole('button', { name: 'Откликнуться' }))
  assert.match((await view.findByRole('alert')).textContent, /Не удалось отправить отклик/)
  assert.ok(view.getByDisplayValue('draft'))
  fireEvent.change(draft, { target: { value: 'fixed' } })
  assert.equal(view.queryByRole('alert'), null)
})
