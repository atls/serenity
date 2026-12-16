import type { DemoCatalogQuery }      from '@serenity/api/serenity/private'

import { DemoCatalogDocument }        from '@serenity/api/serenity/private'
import { DemoCreateCategoryDocument } from '@serenity/api/serenity/private'
import { DemoCreateGroupDocument }    from '@serenity/api/serenity/private'

import { execute }                    from './api/client.js'
import { categories }                 from './categories.js'

type Group = DemoCatalogQuery['categoryGroups']['rows'][number]

const matches = (name: string, expected: string) =>
  name.trim().toLowerCase() === expected.toLowerCase()

const inspect = (groups: ReadonlyArray<Group>) =>
  categories.map((service) => {
    const owners = groups.filter((entry) => matches(entry.name, service.group))
    const existing = groups.flatMap((entry) =>
      entry.children
        .filter((item) => matches(item.name, service.name))
        .map((item) => ({ groupId: entry.id, id: item.id })))
    if (
      owners.length > 1 ||
      existing.length > 1 ||
      (existing.length === 1 && owners[0]?.id !== existing[0].groupId)
    ) {
      throw new Error(`Ambiguous demo category: ${service.name}`)
    }
    return { service, groupId: owners[0]?.id, categoryId: existing[0]?.id }
  })

export const populate = async (endpoint: URL) => {
  const read = async () =>
    inspect((await execute(endpoint, DemoCatalogDocument, {})).categoryGroups.rows)
  const plan = await read()
  let groupsCreated = 0
  let categoriesCreated = 0
  for (const item of plan) {
    if (item.categoryId) continue
    const { service } = item
    if (!item.groupId) {
      // eslint-disable-next-line no-await-in-loop -- A category can only be created after its group.
      const { createCategoryGroup } = await execute(endpoint, DemoCreateGroupDocument, {
        input: { name: service.group },
      })
      if (!createCategoryGroup.result?.id || createCategoryGroup.errors)
        throw new Error(`Could not create group: ${service.group}`)
      item.groupId = createCategoryGroup.result.id
      groupsCreated += 1
    }
    // eslint-disable-next-line no-await-in-loop -- Stop at the first unconfirmed write and resume from a fresh read.
    const { createCategory } = await execute(endpoint, DemoCreateCategoryDocument, {
      input: { name: service.name, groupId: item.groupId },
    })
    if (!createCategory.result?.id || createCategory.errors)
      throw new Error(`Could not create category: ${service.name}`)
    item.categoryId = createCategory.result.id
    categoriesCreated += 1
  }
  const applied = await read()
  if (
    !plan.every(
      (item, index) =>
        item.groupId === applied[index].groupId && item.categoryId === applied[index].categoryId
    )
  )
    throw new Error('Catalog readback does not match the requested services')
  return { groupsCreated, categoriesCreated }
}
