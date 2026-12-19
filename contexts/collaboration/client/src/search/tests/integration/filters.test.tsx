import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'

import assert           from 'node:assert/strict'
import { it }           from 'node:test'

import { fireEvent }    from '@testing-library/react'
import { render }       from '@testing-library/react'
import { waitFor }      from '@testing-library/react'
import { IntlProvider } from 'react-intl'
import React            from 'react'

import { Navigation }   from '@serenity/ui/tests/navigation'

const { ProjectsPage } = await import('@collaboration/client/project/list')

const { SpecialistsPage } = await import('@collaboration/client/specialist/list')

const group = { id: 'group', name: 'Construction', children: [{ id: 'wood', name: 'Wood' }] }
const pages = [
  {
    path: '/projects',
    heading: 'Заказы',
    inputName: 'Поиск заказов',
    filter: 'Специализации',
    checked: true,
    page: <ProjectsPage items={[]} failed={false} groups={[group]} />,
  },
  {
    path: '/specialists',
    heading: 'Специалисты',
    inputName: 'Поиск специалиста',
    filter: 'Разделы',
    checked: false,
    page: <SpecialistsPage items={[]} failed={false} groups={[group]} loginUrl={(path) => path} />,
  },
]
for (const { path, heading, inputName, filter, checked, page } of pages) {
  it(`preserves unrelated parameters when filtering and clearing ${path}`, async (t) => {
    const routes: Array<string> = []
    const view = render(
      <Navigation url={`${path}?q=floor&catId=repairs&sort=new`} routes={routes}>
        <IntlProvider locale='ru' defaultLocale='ru'>
          {page}
        </IntlProvider>
      </Navigation>
    )
    t.after(view.unmount)
    const input = view.getByRole('searchbox', { name: inputName })
    assert.ok(view.getByRole('heading', { name: heading }))
    assert.ok(view.getByText(filter))
    assert.equal(view.getByDisplayValue('floor'), input)
    fireEvent.click(await view.findByText('Construction'))
    const choice = view.getByText('Wood')
    assert.equal(choice.textContent.includes('✓'), checked)
    fireEvent.click(choice)
    await waitFor(() => {
      assert.equal(routes.at(-1), `${path}?q=floor&catId=wood&sort=new`)
    })
    fireEvent.change(input, { target: { value: '' } })
    await waitFor(() => {
      assert.equal(routes.at(-1), `${path}?catId=wood&sort=new`)
    })
    assert.equal(routes.length, 2)
    const url = new URL(routes[1], 'https://example.test')
    assert.equal(url.pathname, path)
    assert.deepEqual(Object.fromEntries(url.searchParams), { catId: 'wood', sort: 'new' })
    fireEvent.click(await view.findByRole('button', { name: 'Сбросить фильтры' }))
    await waitFor(() => {
      assert.equal(routes.at(-1), `${path}?sort=new`)
    })
    assert.equal(routes.length, 3)
    assert.equal(routes[2], `${url.pathname}?sort=new`)
  })
}
