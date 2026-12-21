import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'

import assert                   from 'node:assert/strict'
import { it }                   from 'node:test'

import { ApolloClient }         from '@apollo/client'
import { ApolloLink }           from '@apollo/client'
import { InMemoryCache }        from '@apollo/client'
import { Observable }           from '@apollo/client'
import { ApolloProvider }       from '@apollo/client/react'
import { UserContext }          from '@atls/react-user'
import { fireEvent }            from '@testing-library/react'
import { render }               from '@testing-library/react'
import { MemoryRouterProvider } from 'next-router-mock/MemoryRouterProvider/next-13.5'
import { IntlProvider }         from 'react-intl'
import React                    from 'react'

const { default: Navigation } = await import('../../index.js')

const SessionProvider = UserContext.Provider as React.Provider<string | null>

it('keeps the catalog public and hides the server profile after logout', async (t) => {
  const requests: Array<string | undefined> = []
  const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: new ApolloLink(
      (operation) =>
        new Observable((observer) => {
          requests.push(operation.operationName)
          observer.complete()
        })
    ),
  })
  const me = {
    id: 'member',
    profile: { type: 'customer', photo: null, personalInformation: { firstName: 'Алиса' } },
    member: null,
  }
  t.after(() => {
    client.stop()
  })
  const props = {
    loginUrl: '/login?return_to=%2Fprojects',
    logoutUrl: '/logout',
    settingsUrl: '/settings',
  }
  const menu = (user: string | null, projectsUrl?: string) => (
    <ApolloProvider client={client}>
      <SessionProvider value={user}>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <Navigation me={me} {...props} projectsUrl={projectsUrl} />
        </IntlProvider>
      </SessionProvider>
    </ApolloProvider>
  )

  const view = render(menu(null), { wrapper: MemoryRouterProvider })
  t.after(view.unmount)
  assert.ok(view.container.querySelector('a[href="/"]'))
  assert.equal(view.getByRole('link', { name: 'Специалисты' }).getAttribute('href'), '/specialists')
  assert.equal(view.getByRole('link', { name: 'Заказы' }).getAttribute('href'), '/projects')
  assert.ok(view.getByRole('button', { name: 'Каталог услуг' }))
  assert.equal(view.getByRole('link', { name: 'Вход' }).getAttribute('href'), props.loginUrl)
  assert.equal(view.queryByRole('link', { name: 'Зарегистрироваться' }), null)
  fireEvent.click(view.getByRole('button', { name: 'Открыть меню' }))
  assert.equal(view.getByRole('link', { name: 'Вход' }).getAttribute('href'), props.loginUrl)
  assert.equal(view.queryByRole('link', { name: 'Зарегистрироваться' }), null)
  const home = view.getByRole('link', { name: 'Serenity' })
  assert.equal(home.getAttribute('href'), '/')
  fireEvent.click(home)
  assert.equal(view.queryByRole('button', { name: 'Закрыть меню' }), null)
  assert.ok(view.getByRole('button', { name: 'Открыть меню' }))
  assert.deepEqual(requests, [])

  view.rerender(menu('member'))
  assert.ok(await view.findByText('Алиса'))
  const account = view.getByRole('button', { name: 'Алиса' })
  fireEvent.click(account)
  const logout = view.getByRole('button', { name: 'Выйти' })
  assert.equal(logout.closest('form')?.getAttribute('method'), 'post')
  assert.equal(logout.closest('form')?.getAttribute('action'), props.logoutUrl)
  fireEvent.click(account)
  assert.equal(view.queryByText('Вход'), null)
  assert.equal(view.queryByText('Мои отклики'), null)
  assert.deepEqual(requests, [])

  assert.equal(view.container.querySelector('a[href=""]'), null)
  const destination = 'https://cabinet.example.test/projects'
  view.rerender(menu('member', destination))
  assert.ok(view.container.querySelector(`a[href="${destination}"]`))
  view.rerender(menu(null))
  assert.ok(view.getByText('Вход'))
  assert.equal(view.queryByText('Алиса'), null)
  assert.deepEqual(requests, [])
})
