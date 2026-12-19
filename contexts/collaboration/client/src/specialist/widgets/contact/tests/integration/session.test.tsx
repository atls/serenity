import 'global-jsdom/register'
import '@serenity/ui/tests/hyperion'
import assert                           from 'node:assert/strict'
import { it }                           from 'node:test'

import { MockedProvider }               from '@apollo/client/testing/react'
import { UserContext }                  from '@atls/react-user'
import { render }                       from '@testing-library/react'
import { fireEvent }                    from '@testing-library/react'
import { IntlProvider }                 from 'react-intl'
import React                            from 'react'

import { ChatProvider }                 from '@collaboration/client/discussion/session'
import { AddDiscussionMessageDocument } from '@serenity/api/serenity/public'
import { ChatDiscussionsDocument }      from '@serenity/api/serenity/public'
const { Contact } = await import('@collaboration/client/specialist/contact')
const { Chat } = await import('@collaboration/client/discussion/chat')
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
      {
        request: {
          query: AddDiscussionMessageDocument,
          variables: { input: { recipientId: 'writer', message: 'Draft' } },
        },
        result: { data: { addDiscussionMessage: { result: null } } },
      },
      {
        request: { query: ChatDiscussionsDocument },
        result: { data: { me: { __typename: 'User', id: 'viewer', discussions: [] } } },
      },
    ]
    const view = render(
      <MockedProvider mocks={mocks}>
        <IntlProvider locale='ru' defaultLocale='ru'>
          <Session value='viewer'>
            <ChatProvider me={me} chat={<Chat />}>
              <Contact id='writer' name='Ann' compact />
            </ChatProvider>
          </Session>
        </IntlProvider>
      </MockedProvider>
    )
    t.after(view.unmount)
    if (type === 'customer') {
      const contact = await view.findByRole('button', { name: 'Написать: Ann' })
      contact.focus()
      fireEvent.click(contact)
      assert.ok(await view.findByRole('dialog', { name: 'Ann' }))
      const input = await view.findByPlaceholderText('Напишите сообщение…')
      fireEvent.change(input, { target: { value: 'Draft' } })
      const send = view.getByRole('button', { name: 'Отправить' })
      send.focus()
      fireEvent.click(send)
      assert.match((await view.findByRole('alert')).textContent, /Не удалось отправить сообщение/)
      assert.equal(view.getByDisplayValue('Draft'), input)
      assert.equal(document.activeElement, input)
      fireEvent.keyDown(input, { key: 'Escape' })
      assert.equal(document.activeElement, contact)
      const launcher = view.getByRole('button', { name: 'Диалоги' })
      launcher.focus()
      fireEvent.click(launcher)
      fireEvent.keyDown(view.getByRole('dialog'), { key: 'Escape' })
      assert.equal(document.activeElement, launcher)
    } else {
      assert.ok(await view.findByText('Переписка недоступна для текущего профиля'))
      assert.equal(view.queryByRole('button'), null)
    }
  })
}
