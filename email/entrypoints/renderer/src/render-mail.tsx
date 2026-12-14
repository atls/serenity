import { IntlProvider }         from 'react-intl'
import { renderToStaticMarkup } from 'react-dom/server'
import React                    from 'react'
import mjml2html                from 'mjml'

import Verify                   from '@email/email-verification-template'
import Reset                    from '@email/reset-password-template'

export function renderMail(template: string, payload: unknown, webVersionUrl?: string) {
  if (!payload || typeof payload !== 'object') throw new Error('Missing email payload')
  let content: React.ReactElement
  if (
    template === 'email-verification' &&
    'email' in payload &&
    payload.email &&
    typeof payload.email === 'object' &&
    'verificationToken' in payload.email &&
    typeof payload.email.verificationToken === 'string' &&
    payload.email.verificationToken
  ) {
    content = (
      <Verify
        url={{
          query: { email: { verificationToken: payload.email.verificationToken }, webVersionUrl },
        }}
      />
    )
  } else if (
    template === 'reset-password' &&
    'resetToken' in payload &&
    typeof payload.resetToken === 'string' &&
    payload.resetToken
  ) {
    content = <Reset url={{ query: { resetToken: payload.resetToken, webVersionUrl } }} />
  } else {
    throw new Error('Invalid template or email payload')
  }
  const markup = renderToStaticMarkup(
    <IntlProvider locale='ru' defaultLocale='ru'>
      {content}
    </IntlProvider>
  )
  return mjml2html(markup, { validationLevel: 'strict', keepComments: false, minify: true }).html
}
