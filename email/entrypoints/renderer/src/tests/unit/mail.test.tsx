import assert                   from 'node:assert/strict'
import { it }                   from 'node:test'

import { JSDOM }                from 'jsdom'

import { renderMail }           from '../../render-mail.js'
import { resolveWebVersionUrl } from '../../web-version-url.js'

it('compiles both transactional emails with their subjects and action links', (t) => {
  const previous = process.env.ACCOUNTS_URL
  process.env.ACCOUNTS_URL = 'https://accounts.example.test'
  t.after(() => {
    if (previous === undefined) delete process.env.ACCOUNTS_URL
    else process.env.ACCOUNTS_URL = previous
  })
  const webVersionUrl = resolveWebVersionUrl('sample', 'https://mail.example.test/s/')
  assert.equal(webVersionUrl, 'https://mail.example.test/s/sample')
  const webVersionUrls: Array<string | undefined> = [
    webVersionUrl,
    resolveWebVersionUrl('sample', ''),
  ]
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
    for (const url of webVersionUrls) {
      const dom: JSDOM = new JSDOM(renderMail(template, payload, url))
      try {
        const { document } = dom.window
        assert.equal(document.title.trim(), subject)
        const actionUrl: string = `${process.env.ACCOUNTS_URL}${path}`
        const urls = Array.from(document.querySelectorAll('a'), (link) => link.href)
        assert.deepEqual(urls, url ? [actionUrl, url] : [actionUrl])
        assert.equal(document.querySelector('mjml, mj-body, mj-button'), null)
      } finally {
        dom.window.close()
      }
    }
  }
})

it('omits absent, unsafe or non-HTTPS web-version URLs', () => {
  for (const url of [
    '',
    'undefined',
    'http://email:3000/s',
    'https://mail.example.test/s?token=fixture',
  ]) {
    assert.equal(resolveWebVersionUrl('sample', url), undefined)
  }
  assert.equal(resolveWebVersionUrl('../sample', 'https://mail.example.test/s'), undefined)
})

it('rejects a missing token instead of rendering a broken action link', () => {
  assert.throws(() => renderMail('reset-password', {}, 'https://mail.example.test/s/sample'))
})
