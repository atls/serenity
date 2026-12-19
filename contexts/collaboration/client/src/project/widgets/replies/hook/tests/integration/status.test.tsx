import 'global-jsdom/register'

import type { PropsWithChildren } from 'react'

import assert                     from 'node:assert/strict'
import { it }                     from 'node:test'

import { ApolloClient }           from '@apollo/client'
import { ApolloLink }             from '@apollo/client'
import { InMemoryCache }          from '@apollo/client'
import { Observable }             from '@apollo/client'
import { ApolloProvider }         from '@apollo/client/react'
import { gql }                    from '@apollo/client'
import { act }                    from '@testing-library/react'
import { renderHook }             from '@testing-library/react'
import { waitFor }                from '@testing-library/react'
import React                      from 'react'

import { useReplies }             from '../../hook.js'

it('refreshes server data and active conversations after accepting an offer', async (t) => {
  const requests: Array<string> = []
  const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: new ApolloLink(
      (operation) =>
        new Observable((observer) => {
          requests.push(operation.operationName ?? '')
          const data =
            operation.operationName === 'ConfirmProjectReply'
              ? { confirmProjectReply: { result: { id: 'reply-1', status: 'accepted' } } }
              : { __typename: 'Query' }
          observer.next({ data })
          observer.complete()
        })
    ),
  })
  t.after(() => {
    client.stop()
  })
  const queries = [
    gql`
      query Me {
        __typename
      }
    `,
    gql`
      query ChatDiscussions {
        __typename
      }
    `,
    gql`
      query ProjectReplies {
        __typename
      }
    `,
    gql`
      query Projects {
        __typename
      }
    `,
    gql`
      query Categories {
        __typename
      }
    `,
  ]
  for (const query of queries) {
    const subscription = client.watchQuery({ query, fetchPolicy: 'network-only' }).subscribe({})
    t.after(() => {
      subscription.unsubscribe()
    })
  }
  await waitFor(() => {
    assert.equal(requests.length, queries.length)
  })
  requests.length = 0
  const refresh = t.mock.fn()
  const { result, unmount } = renderHook(() => useReplies('project-1', undefined, refresh), {
    wrapper: ({ children }: PropsWithChildren) => (
      <ApolloProvider client={client}>{children}</ApolloProvider>
    ),
  })
  t.after(unmount)
  await act(async () => {
    await result.current.onAcceptProject()
  })
  await waitFor(() => {
    assert.equal(refresh.mock.callCount(), 1)
    assert.deepEqual(requests.toSorted(), [
      'ChatDiscussions',
      'ConfirmProjectReply',
      'ProjectReplies',
    ])
  })
})

it('reports a rejected status update and specialist selection with the selected reply id', async (t) => {
  const reportError = t.mock.fn()
  const previous = Object.getOwnPropertyDescriptor(window, 'reportError')
  Object.defineProperty(window, 'reportError', { configurable: true, value: reportError })
  t.after(() => {
    if (previous) Object.defineProperty(window, 'reportError', previous)
    else Reflect.deleteProperty(window, 'reportError')
  })

  const requests: Array<{ name: string; variables: unknown }> = []
  const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: new ApolloLink(
      (operation) =>
        new Observable((observer) => {
          requests.push({ name: operation.operationName ?? '', variables: operation.variables })
          observer.error(new Error(`Rejected ${operation.operationName}`))
        })
    ),
  })
  const { result, unmount } = renderHook(() => useReplies('project-1'), {
    wrapper: ({ children }: PropsWithChildren) => (
      <ApolloProvider client={client}>{children}</ApolloProvider>
    ),
  })
  t.after(unmount)
  t.after(() => {
    client.stop()
  })
  const reply = {
    id: 'reply-1',
    photo: null,
    personalInformation: { firstName: 'A', lastName: 'B' },
  }

  act(() => {
    result.current.onChangeStatus('declined', 'published', reply)
  })
  await waitFor(() => {
    assert.equal(reportError.mock.callCount(), 1)
  })

  act(() => {
    result.current.onChangeStatus('chosen', 'published', reply)
  })
  assert.equal(result.current.visible, true)
  assert.equal(requests.length, 1)
  act(() => {
    result.current.onChooseSpecialist()
  })
  await waitFor(() => {
    assert.equal(reportError.mock.callCount(), 2)
  })
  assert.equal(result.current.visible, true)

  assert.deepEqual(requests, [
    { name: 'ChangeReplyStatus', variables: { input: { replyId: 'reply-1', status: 'declined' } } },
    { name: 'ChooseSpecialist', variables: { input: { replyId: 'reply-1' } } },
  ])
})
