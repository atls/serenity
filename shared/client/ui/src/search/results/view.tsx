import type { ReactElement } from 'react'
import type { ReactNode }    from 'react'

import React                 from 'react'

import { Section }           from '@serenity/ui/layout'
import { Box }               from '@serenity/ui/layout'
import { Title }             from '@serenity/ui/text'
import { columns }           from '@serenity/ui/layout'
import { title }             from '@serenity/ui/layout'

import { Feedback }          from '../feedback/view.js'
import { Search }            from '../view.js'
import { row }               from './styles.css.js'
import { area }              from './styles.css.js'
export function SearchResults({
  name,
  loading,
  failed,
  empty,
  onRetry,
  onReset,
  children,
  filters,
  query,
  placeholder,
  onSearch,
}: {
  name: string
  loading: boolean
  failed: boolean
  empty: boolean
  onRetry: () => void
  onReset?: () => void
  children: ReactElement
  filters: ReactNode
  query: string
  placeholder: string
  onSearch: (value: string) => void
}) {
  return (
    <Section className={columns}>
      <Box className={area} flexDirection='column'>
        <Box className={row}>
          <Title className={title}>{name}</Title>
        </Box>
        <Search defaultValue={query} placeholder={placeholder} onSearch={onSearch} />
        <Feedback
          loading={loading}
          failed={failed}
          empty={empty}
          onRetry={onRetry}
          onReset={onReset}
        >
          {children}
        </Feedback>
      </Box>
      {filters}
    </Section>
  )
}
