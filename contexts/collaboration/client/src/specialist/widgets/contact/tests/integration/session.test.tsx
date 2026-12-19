import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'
import assert                      from 'node:assert/strict'
import { it }                      from 'node:test'

import { MockedProvider }          from '@apollo/client/testing/react'
import { UserContext }             from '@atls/react-user'
import { render }                  from '@testing-library/react'
import { fireEvent }               from '@testing-library/react'
import { IntlProvider }            from 'react-intl'
import React                       from 'react'

import { MeDocument }              from '@serenity/api/serenity/public'
import { ChatDiscussionsDocument } from '@serenity/api/serenity/public'

import { ChatProvider }            from '../../../../../discussion/session.js'
const { Contact } = await import('../../view.js')
const { Chat } = await import('../../../../../discussion/widgets/chat/index.js')
const Session = UserContext.Provider as React.Provider<string | null>
for (const type of [null, 'customer', 'specialist']) {
  it(`keeps contact and chat availability aligned for ${String(type)}`, async (t) => {
    const me = {
      __typename: 'User',
      id: 'viewer',
      profile: type ? { type, photo: null, personalInformation: { firstName: 'User' } } : null,
      member: null,
    }
    const mocks = [
      { request: { query: MeDocument }, result: { data: { me } }, delay: 0 },
      {
        request: { query: ChatDiscussionsDocument },
        result: { data: { me: { __typename: 'User', id: 'viewer', discussions: [] } } },
      },
    ]
    const view = render(
      <MockedProvider mocks={mocks}>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <Session value='viewer'>
            <ChatProvider chat={<Chat />}>
              <Contact id='writer' name='Ann' compact />
            </ChatProvider>
          </Session>
        </IntlProvider>
      </MockedProvider>
    )
    t.after(view.unmount)
    if (type === 'customer') {
      fireEvent.click(await view.findByRole('button', { name: 'Написать: Ann' }))
      assert.ok(await view.findByRole('dialog', { name: 'Ann' }))
      assert.ok(await view.findByPlaceholderText('Напишите сообщение…'))
    } else {
      assert.ok(await view.findByText('Переписка недоступна для текущего профиля'))
      assert.equal(view.queryByRole('button'), null)
    }
  })
}
