import '@testing/fragment-dom'

import type { PropsWithChildren } from 'react'

import assert                     from 'node:assert/strict'
import { it }                     from 'node:test'

import { ApolloClient }           from '@apollo/client/core/index.js'
import { ApolloLink }             from '@apollo/client/core/index.js'
import { InMemoryCache }          from '@apollo/client/core/index.js'
import { Observable }             from '@apollo/client/core/index.js'
import { ApolloProvider }         from '@apollo/client/react/index.js'
import { act }                    from '@testing-library/react'
import { renderHook }             from '@testing-library/react'
import { waitFor }                from '@testing-library/react'
import React                      from 'react'

import { useCreate }              from '../useCreate.js'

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
          requests.push({ name: operation.operationName, variables: operation.variables })
          observer.error(new Error(`Rejected ${operation.operationName}`))
        })
    ),
  })
  const { result, unmount } = renderHook(() => useCreate('project-1'), {
    wrapper: ({ children }: PropsWithChildren) => (
      <ApolloProvider client={client}>{children}</ApolloProvider>
    ),
  })
  t.after(unmount)
  t.after(() => {
    client.stop()
  })
  const reply = { id: 'reply-1', personalInformation: { firstName: 'A', lastName: 'B' } }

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
