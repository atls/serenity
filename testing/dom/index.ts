import './install-dom.js'

import type { TestContext }     from 'node:test'
import type { ReactElement }    from 'react'

import assert                   from 'node:assert/strict'
import { readFile }             from 'node:fs/promises'

import { createSerializer }     from '@emotion/jest'
import { render }               from '@testing-library/react'
import { MemoryRouterProvider } from 'next-router-mock/MemoryRouterProvider/next-13.5'
import format                   from 'pretty-format'

export function renderFragment(context: TestContext, element: ReactElement): DocumentFragment {
  const view = render(element, { wrapper: MemoryRouterProvider })
  context.after(view.unmount)
  return view.asFragment()
}

export async function assertFragmentSnapshot(
  fragment: DocumentFragment,
  fixture: URL
): Promise<void> {
  const actual = format(fragment, {
    plugins: [createSerializer(), format.plugins.DOMElement],
  })
  assert.equal(actual, (await readFile(fixture, 'utf8')).trimEnd())
}
