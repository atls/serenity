import '@testing/fragment-dom'
import '@testing/fragment-dom/hyperion'

import assert                from 'node:assert/strict'
import { it }                from 'node:test'

import { ApolloClient }      from '@apollo/client'
import { ApolloLink }        from '@apollo/client'
import { InMemoryCache }     from '@apollo/client'
import { Observable }        from '@apollo/client'
import { ApolloProvider }    from '@apollo/client/react'
import { fireEvent }         from '@testing-library/react'
import { render }            from '@testing-library/react'
import { waitFor }           from '@testing-library/react'
import { IntlProvider }      from 'react-intl'
import React                 from 'react'

import { ThemeProvider }     from '@ui/theme'
import { observeNavigation } from '@testing/fragment-dom/navigation'

const { ProjectsPage } = await import('../../index.js')

it('keeps the category and unrelated URL parameters when clearing the project search', async (t) => {
  const routes = observeNavigation(t, '/projects?q=floor&catId=repairs&sort=new', 'replace')
  const searches: Array<unknown> = []
  const group = { id: 'group', name: 'Construction', children: [{ id: 'wood', name: 'Wood' }] }
  const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: new ApolloLink(
      (operation) =>
        new Observable((observer) => {
          if (operation.operationName === 'SearchProjects') {
            searches.push(operation.variables)
            observer.next({ data: { search: { projects: { rows: [] } } } })
          } else {
            observer.next({ data: { categoryGroups: { rows: [group] } } })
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
      <IntlProvider locale='ru' defaultLocale='ru'>
        <ThemeProvider>
          <ProjectsPage />
        </ThemeProvider>
      </IntlProvider>
    </ApolloProvider>
  )
  t.after(view.unmount)
  const input = view.getByRole('searchbox')
  assert.equal(view.getByDisplayValue('floor'), input)
  fireEvent.click(await view.findByText('Construction'))
  fireEvent.click(view.getByText('Wood'))
  await waitFor(() => {
    assert.deepEqual(searches.at(-1), { query: 'floor', filters: { categoryId: 'wood' } })
  })
  fireEvent.change(input, { target: { value: '' } })
  await waitFor(() => {
    assert.deepEqual(searches.at(-1), { query: '', filters: { categoryId: 'wood' } })
  })
  assert.equal(routes.length, 2)
  const url = new URL(routes[1], 'https://example.test')
  assert.equal(url.pathname, '/projects')
  assert.deepEqual(Object.fromEntries(url.searchParams), { catId: 'wood', sort: 'new' })
  const selected = view.getByRole('button', { name: 'Wood', pressed: true })
  fireEvent.click(selected)
  await waitFor(() => {
    assert.deepEqual(searches.at(-1), { query: '', filters: null })
  })
  assert.deepEqual(Object.fromEntries(new URL(routes[2], 'https://example.test').searchParams), {
    sort: 'new',
  })
})
