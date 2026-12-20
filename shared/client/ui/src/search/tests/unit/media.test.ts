import '../../../tests/hyperion.js'
import assert            from 'node:assert/strict'
import { it }            from 'node:test'

import { setAdapter }    from '@vanilla-extract/css/adapter'
import { mockAdapter }   from '@vanilla-extract/css/adapter'
import { removeAdapter } from '@vanilla-extract/css/adapter'

import { media }         from '@serenity/theme/tokens'
import { spacing }       from '@serenity/theme/tokens'

it('applies compact padding to both search fields through the shared mobile query', async (t) => {
  const rules = new Map<string, Parameters<typeof mockAdapter.appendCss>[0]>()
  setAdapter({
    ...mockAdapter,
    appendCss(block) {
      if (block.type === 'local') rules.set(block.selector, block)
    },
  })
  t.after(removeAdapter)
  const { shapes } = await import('../../styles.css.js')
  for (const [name, shape] of Object.entries(shapes)) {
    const block = shape.className
      .split(/\s+/u)
      .map((selector) => rules.get(selector))
      .find((rule) => rule?.type === 'local' && rule.rule.paddingInline !== undefined)
    assert.ok(block?.type === 'local')
    assert.equal(block.rule.paddingInline, name === 'large' ? spacing.g24 : spacing.g20)
    assert.equal(block.rule['@media']?.[media.mobile]?.paddingInline, spacing.g16)
  }
})
