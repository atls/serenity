import '@testing/fragment-dom'

import type { PropsWithChildren } from 'react'

import assert                     from 'node:assert/strict'
import { it }                     from 'node:test'

import { act }                    from '@testing-library/react'
import { renderHook }             from '@testing-library/react'
import { MemoryRouterProvider }   from 'next-router-mock/MemoryRouterProvider/next-13.5'
import { useRouter }              from 'next/router.js'
import React                      from 'react'

import { useSearchFilters }       from '../../index.js'

for (const path of ['/projects', '/specialists']) {
  it(`keeps independent URL parameters and clears filters on ${path}`, (t) => {
    const { result, unmount } = renderHook(
      () => ({ filters: useSearchFilters(), router: useRouter() }),
      {
        wrapper: ({ children }: PropsWithChildren) => (
          <MemoryRouterProvider url={`${path}?q=floor&catId=repairs&sort=new`}>
            {children}
          </MemoryRouterProvider>
        ),
      }
    )
    t.after(unmount)
    assert.equal(result.current.filters.searchQuery, 'floor')
    assert.equal(result.current.filters.activeCategory, 'repairs')
    act(() => {
      result.current.filters.onSearch('metal & wood')
    })
    assert.deepEqual(result.current.router.query, {
      q: 'metal & wood',
      catId: 'repairs',
      sort: 'new',
    })
    act(() => {
      result.current.filters.selectCategory('wood')
    })
    assert.deepEqual(result.current.router.query, { q: 'metal & wood', catId: 'wood', sort: 'new' })
    act(() => {
      result.current.filters.onSearch('')
    })
    assert.deepEqual(result.current.router.query, { catId: 'wood', sort: 'new' })
    act(() => {
      result.current.filters.selectCategory('')
    })
    assert.equal(result.current.router.asPath, `${path}?sort=new`)
  })
}
