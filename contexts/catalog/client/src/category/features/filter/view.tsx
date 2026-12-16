import React                 from 'react'

import { Button }            from '@serenity/ui/button'

import { useCategoryGroups } from './api/useCategoryGroups.js'

interface FiltersProps {
  title: string
  activeCategory: string
  selectCategory: (id: string) => void
}
export function CategoryFilter({ title, activeCategory, selectCategory }: FiltersProps) {
  const groups = useCategoryGroups()
  return (
    <div>
      <h2>{title}</h2>
      {groups.map((group) => (
        <details
          key={group.id}
          open={group.children.some((category) => category.id === activeCategory)}
        >
          <summary>{group.name}</summary>
          {group.children.map((category) => {
            const active = category.id === activeCategory
            return (
              <Button
                key={category.id}
                type='button'
                selected={!active}
                aria-pressed={active}
                onClick={() => {
                  selectCategory(active ? '' : category.id)
                }}
              >
                {category.name}
              </Button>
            )
          })}
        </details>
      ))}
    </div>
  )
}
