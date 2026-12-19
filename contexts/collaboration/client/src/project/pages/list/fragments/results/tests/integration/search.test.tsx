import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'

import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { fireEvent }    from '@testing-library/react'
import { render }       from '@testing-library/react'
import { IntlProvider } from 'react-intl'
import React            from 'react'

import { Navigation }   from '@serenity/ui/tests/navigation'

const { ProjectsPage } = await import('@collaboration/client/project/list')

it('renders a project from the category search and keeps the query visible', async (t) => {
  const row = {
    id: 'order',
    name: 'Repair the floor',
    category: { id: 'repairs', name: 'Repairs' },
    description: null,
    budget: 1200,
    address: { formatted: 'District' },
    owner: {
      profile: { personalInformation: { firstName: 'Test', lastName: 'Customer' }, photo: null },
    },
  }
  const result = {
    data: {
      search: {
        projects: {
          rows: [
            row,
            ...Array.from({ length: 5 }, (_, i) => ({
              ...row,
              owner: i === 0 ? { profile: null } : row.owner,
              id: String(i),
              name: `Order ${i + 2}`,
            })),
          ],
        },
      },
    },
  }
  const view = render(
    <Navigation url='/projects?q=floor&catId=repairs' routes={[]}>
      <IntlProvider locale='ru' defaultLocale='ru'>
        <ProjectsPage items={result.data.search.projects.rows} groups={[]} failed={false} />
      </IntlProvider>
    </Navigation>
  )
  t.after(view.unmount)
  assert.equal(view.getByDisplayValue('floor'), view.getByRole('searchbox'))
  const link = await view.findByRole('link', { name: 'Repair the floor' })
  assert.equal(link.getAttribute('href'), `/projects/${row.id}`)
  assert.equal(view.getByRole('link', { name: 'Order 6' }).getAttribute('href'), '/projects/4')
  assert.equal(view.queryByRole('button', { name: '2' }), null)
  assert.equal(view.queryByText('6'), null)
  assert.equal(view.getAllByText('Test Customer').length, 5)
})

it('retries the server search without losing the filters or confusing failure with an empty result', (t) => {
  const routes: Array<string> = []
  const retry = t.mock.fn()
  const page = (failed: boolean) => (
    <Navigation routes={routes} url='/projects?q=floor&catId=repairs' refresh={retry}>
      <IntlProvider locale='ru' defaultLocale='ru'>
        <ProjectsPage items={[]} groups={[]} failed={failed} />
      </IntlProvider>
    </Navigation>
  )
  const view = render(page(true))
  t.after(view.unmount)
  assert.equal(view.queryByText('Ничего не нашли'), null)
  fireEvent.click(view.getByRole('button', { name: 'Повторить' }))
  assert.equal(retry.mock.callCount(), 1)
  assert.deepEqual(routes, [])
  view.rerender(page(false))
  assert.ok(view.getByText('Ничего не нашли'))
  assert.ok(view.getByDisplayValue('floor'))
  assert.equal(view.queryByRole('alert'), null)
})
