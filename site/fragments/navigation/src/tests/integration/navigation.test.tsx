import '@testing/fragment-dom'

import assert             from 'node:assert/strict'
import { it }             from 'node:test'

import { ApolloClient }   from '@apollo/client'
import { ApolloLink }     from '@apollo/client'
import { InMemoryCache }  from '@apollo/client'
import { ApolloProvider } from '@apollo/client/react'
import { UserContext }    from '@atls/react-user'
import { IntlProvider }   from 'react-intl'
import React              from 'react'

import { MeDocument }     from '@serenity/api/serenity/public'
import { ThemeProvider }  from '@ui/theme'
import { renderFragment } from '@testing/fragment-dom'

import Navigation         from '../../index.js'

const SessionProvider = UserContext.Provider as React.Provider<string | null>

it('keeps the catalog public and hides cached profile data from guests', (t) => {
  const client = new ApolloClient({ cache: new InMemoryCache(), link: ApolloLink.empty() })
  t.after(() => {
    client.stop()
  })
  const query = t.mock.method(client, 'watchQuery')
  const render = (user: string | null) =>
    renderFragment(
      t,
      <ApolloProvider client={client}>
        <SessionProvider value={user}>
          <IntlProvider
            locale='ru'
            defaultLocale='ru'
            messages={{ '@site/navigation-fragment.login': 'Вход' }}
          >
            <ThemeProvider>
              <Navigation />
            </ThemeProvider>
          </IntlProvider>
        </SessionProvider>
      </ApolloProvider>
    )

  const guest = render(null)
  assert.ok(guest.querySelector('a[href="/"]'))
  assert.equal(guest.querySelector('a[href="/specialists"]')?.textContent, 'Специалисты')
  assert.equal(guest.querySelector('a[href="/projects"]')?.textContent, 'Заказы')
  assert.match(guest.textContent, /Каталог услуг/)
  assert.match(guest.textContent, /Вход/)
  assert.equal(query.mock.callCount(), 0)

  client.writeQuery({
    query: MeDocument,
    data: {
      me: {
        profile: { type: 'specialist', photo: null, personalInformation: { firstName: 'Алиса' } },
        member: null,
      },
    },
  })
  const member = render('member')
  assert.match(member.textContent, /Алиса/)
  assert.doesNotMatch(member.textContent, /Вход/)
  assert.doesNotMatch(render(null).textContent, /Алиса/)
})
