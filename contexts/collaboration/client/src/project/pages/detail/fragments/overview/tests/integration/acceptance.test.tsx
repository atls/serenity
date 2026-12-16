import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'
import assert                     from 'node:assert/strict'
import { it }                     from 'node:test'

import { ApolloClient }           from '@apollo/client'
import { ApolloLink }             from '@apollo/client'
import { InMemoryCache }          from '@apollo/client'
import { Observable }             from '@apollo/client'
import { ApolloProvider }         from '@apollo/client/react'
import { UserContext }            from '@atls/react-user'
import { fireEvent }              from '@testing-library/react'
import { render }                 from '@testing-library/react'
import { IntlProvider }           from 'react-intl'
import React                      from 'react'

import { ProjectsDocument }       from '@serenity/api/serenity/public'
import { ProjectRepliesDocument } from '@serenity/api/serenity/public'
import { ThemeProvider }          from '@ui/theme'

const { Overview } = await import('../../fragment.js')
const SessionProvider = UserContext.Provider as React.Provider<string | null>

it('updates the displayed order after accepting without reloading or tracking it twice', async (t) => {
  const project = {
    id: 'P000001',
    name: 'Test project',
    status: 'selected',
    description: null,
    beginningOfWork: 'soon',
    publicationDate: null,
    budget: 4200,
    worksheet: '{}',
    legalEntitiesOnly: false,
    views: 1,
    replyCount: 1,
    category: { name: 'Category' },
    address: { formatted: null },
    photos: [],
    owner: {
      member: { openProjects: 1, completedProjects: 0 },
      activity: null,
      profile: {
        personalInformation: { firstName: 'Test', lastName: 'Customer' },
        address: null,
        photo: null,
      },
    },
  }
  const variables = { filters: { id: [project.id] } }
  const me = {
    id: 'member',
    profile: { type: 'specialist', photo: null },
    replies: [{ id: 'reply', status: 'chosen', discussion: { id: 'discussion', messages: [] } }],
  }
  const cache = new InMemoryCache()
  cache.writeQuery({ query: ProjectsDocument, variables, data: { projects: { rows: [project] } } })
  cache.writeQuery({
    query: ProjectRepliesDocument,
    variables: { projectId: project.id },
    data: { me },
  })
  const requests: Array<{ name: string | undefined; variables: unknown }> = []
  const client = new ApolloClient({
    cache,
    link: new ApolloLink(
      (operation) =>
        new Observable((observer) => {
          requests.push({ name: operation.operationName, variables: operation.variables })
          if (operation.operationName === 'ConfirmProjectReply') {
            observer.next({
              data: { confirmProjectReply: { result: { id: 'reply', status: 'accepted' } } },
            })
          } else if (operation.operationName === 'Projects') {
            observer.next({ data: { projects: { rows: [{ ...project, status: 'performed' }] } } })
          } else if (operation.operationName === 'ProjectReplies') {
            observer.next({ data: { me: { ...me, replies: [] } } })
          } else {
            observer.error(new Error('Unexpected request'))
          }
          observer.complete()
        })
    ),
  })
  t.after(() => {
    client.stop()
  })
  const view = render(
    <ApolloProvider client={client}>
      <SessionProvider value='member'>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <ThemeProvider>
            <Overview project={project} />
          </ThemeProvider>
        </IntlProvider>
      </SessionProvider>
    </ApolloProvider>
  )
  t.after(view.unmount)
  assert.ok(view.getByText('Исполнитель выбран'))
  const button = await view.findByRole('button', { name: 'Начать сотрудничество' })
  assert.deepEqual(requests, [])
  const script = document.head.querySelector('script[src*="/track/"]')
  assert.ok(script)
  fireEvent.click(button)
  await view.findByText('В работе')
  assert.equal(view.queryByText('Исполнитель выбран'), null)
  assert.deepEqual(
    requests.filter(({ name }) => name === 'Projects'),
    [{ name: 'Projects', variables }]
  )
  assert.equal(document.head.querySelector('script[src*="/track/"]'), script)
})
