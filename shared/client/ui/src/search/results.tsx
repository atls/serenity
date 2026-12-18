import type { ReactNode } from 'react'

import React              from 'react'

import { Section }        from '@serenity/ui/layout'
import { Box }            from '@serenity/ui/layout'
import { Text }           from '@serenity/ui/text'
import { Title }          from '@serenity/ui/text'
import { columns }        from '@serenity/ui/layout'
import { title }          from '@serenity/ui/layout'

import { Search }         from './view.js'
import { row }            from './styles.css.js'
import { area }           from './styles.css.js'
export function SearchResults({
  name,
  count,
  children,
  filters,
  query,
  placeholder,
  onSearch,
}: {
  name: string
  count: string
  children: ReactNode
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
          <Text>{count}</Text>
        </Box>
        <Search defaultValue={query} placeholder={placeholder} onSearch={onSearch} />
        {children}
      </Box>
      {filters}
    </Section>
  )
}
