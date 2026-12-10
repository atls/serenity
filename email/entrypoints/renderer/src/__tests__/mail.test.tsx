import assert         from 'node:assert/strict'
import { it }         from 'node:test'

import { JSDOM }      from 'jsdom'

import { renderMail } from '../render-mail.js'

it('compiles both transactional emails with their subjects and action links', (t) => {
  const previous = process.env.ACCOUNTS_URL
  process.env.ACCOUNTS_URL = 'https://accounts.example.test'
  t.after(() => {
    if (previous === undefined) delete process.env.ACCOUNTS_URL
    else process.env.ACCOUNTS_URL = previous
  })
  const webVersionUrl = 'https://mail.example.test/s/sample'
  const cases = [
    {
      subject: 'Подтверждение Email адреса',
      path: '/verify/sample',
      template: 'email-verification',
      payload: { email: { verificationToken: 'sample' } },
    },
    {
      subject: 'Сброс пароля',
      path: '/change-password/sample',
      template: 'reset-password',
      payload: { resetToken: 'sample' },
    },
  ]
  for (const { subject, path, template, payload } of cases) {
    const html = renderMail(template, payload, webVersionUrl)
    const dom = new JSDOM(html)
    try {
      const { document } = dom.window
      assert.equal(document.title.trim(), subject)
      const urls = Array.from(document.querySelectorAll('a'), (link) => link.href)
      assert.ok(urls.includes(process.env.ACCOUNTS_URL + path))
      assert.ok(urls.includes(webVersionUrl))
      assert.equal(document.querySelector('mjml, mj-body, mj-button'), null)
    } finally {
      dom.window.close()
    }
  }
})

it('rejects a missing token instead of rendering a broken action link', () => {
  assert.throws(() => renderMail('reset-password', {}, 'https://mail.example.test/s/sample'))
})
