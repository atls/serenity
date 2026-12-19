import '../../../tests/hyperion.js'
import assert                   from 'node:assert/strict'
import { it }                   from 'node:test'

import { renderToStaticMarkup } from 'react-dom/server'
import React                    from 'react'

const { Footer, footerLinks } = await import('../../index.js')

it('renders localized links without a client provider and isolates installation settings', () => {
  const first = renderToStaticMarkup(
    <Footer
      locale='ru'
      links={footerLinks({
        SERENITY_RULES_URL: 'https://one.example.test/rules',
        SERENITY_TELEGRAM_URL: 'https://one.example.test/chat',
      })}
    />
  )
  const second = renderToStaticMarkup(
    <Footer
      locale='ru'
      links={footerLinks({
        SERENITY_OFFER_URL: 'https://two.example.test/offer',
      })}
    />
  )
  assert.match(first, /aria-label="Документы"/u)
  assert.match(first, /Правила/u)
  assert.match(first, /aria-label="Telegram"/u)
  assert.ok(first.includes('https://one.example.test/rules'))
  assert.doesNotMatch(first, /Оферта/u)
  assert.match(second, /Оферта/u)
  assert.ok(second.includes('https://two.example.test/offer'))
  assert.doesNotMatch(second, /Правила|Telegram|one\.example/u)
})
