import { useQuery }                 from '@apollo/client/react'
import { useState }                 from 'react'
import React                        from 'react'

import { FilterCategoriesDocument } from '@serenity/api/serenity/public'
import { Button }                   from '@serenity/ui/button'
import { Section }                  from '@serenity/ui/layout'
import { Box }                      from '@serenity/ui/layout'
import { Text }                     from '@serenity/ui/text'
import { Condition }                from '@ui/condition'
import { quiet }                    from '@serenity/ui/button'

import { heading }                  from './styles.css.js'
import { panel }                    from './styles.css.js'
import { choice }                   from './styles.css.js'
import { toggle }                   from './styles.css.js'
import { mark }                     from './styles.css.js'

interface Props {
  check?: boolean
  title: string
  activeCategory: string
  selectCategory: (id: string) => void
}
export function CategoryFilter({ check, title, activeCategory, selectCategory }: Props) {
  const { data } = useQuery(FilterCategoriesDocument)
  const [expanded, setExpanded] = useState<string>()
  return (
    <Section flexDirection='column'>
      <Text className={heading}>{title}</Text>
      <Box className={panel} flexDirection='column'>
        {data?.categoryGroups.rows.map((group) => {
          const open =
            expanded === undefined
              ? group.children.some((entry) => entry.id === activeCategory)
              : expanded === group.id
          return (
            <Box key={group.id} flexDirection='column'>
              <Button
                type='button'
                shape={toggle}
                appearance={quiet}
                aria-expanded={open}
                onClick={() => {
                  setExpanded(open ? '' : group.id)
                }}
              >
                {group.name}
              </Button>
              <Condition match={open}>
                {group.children.map((entry) => {
                  const selected = entry.id === activeCategory
                  return (
                    <Button
                      key={entry.id}
                      type='button'
                      appearance={quiet}
                      shape={choice}
                      aria-pressed={selected}
                      onClick={() => {
                        selectCategory(selected ? '' : entry.id)
                      }}
                    >
                      <Condition match={Boolean(check)}>
                        <Text aria-hidden className={mark}>
                          ✓
                        </Text>
                      </Condition>
                      {entry.name}
                    </Button>
                  )
                })}
              </Condition>
            </Box>
          )
        })}
      </Box>
    </Section>
  )
}
