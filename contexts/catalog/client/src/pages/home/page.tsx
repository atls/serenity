import type { CategoriesQuery } from '@serenity/api/serenity/public'

import React                    from 'react'

import { SearchFragment }       from './fragments/search/fragment.js'

export function HomePage({ categories }: { categories: CategoriesQuery['categories']['rows'] }) {
  return <SearchFragment categories={categories} />
}
