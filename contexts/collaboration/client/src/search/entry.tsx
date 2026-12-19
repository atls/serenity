'use client'

import type { FilterCategoriesQuery } from '@serenity/api/serenity/public'
import type { ReactElement }          from 'react'

import React                          from 'react'

import { CategoryFilter }             from '@catalog/client/category/filter'
import { SearchResults }              from '@serenity/ui/search'

import { useFilters }                 from './hook/hook.js'

interface Props {
  name: string
  placeholder: string
  filterTitle: string
  check?: boolean
  groups: FilterCategoriesQuery['categoryGroups']['rows']
  failed: boolean
  empty: boolean
  children: ReactElement
}

export function Results({
  name,
  placeholder,
  filterTitle,
  check,
  groups,
  failed,
  empty,
  children,
}: Props) {
  const { query, category, select, search, reset, retry, loading } = useFilters()
  return (
    <SearchResults
      name={name}
      placeholder={placeholder}
      loading={loading}
      failed={failed}
      empty={empty}
      query={query}
      filters={
        <CategoryFilter
          groups={groups}
          title={filterTitle}
          check={check}
          activeCategory={category}
          selectCategory={select}
        />
      }
      onRetry={retry}
      onReset={query || category ? reset : undefined}
      onSearch={search}
    >
      {children}
    </SearchResults>
  )
}
