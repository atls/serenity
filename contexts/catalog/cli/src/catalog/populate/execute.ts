import type { DemoCatalogQuery }      from '@serenity/api/serenity/private'

import { DemoCatalogDocument }        from '@serenity/api/serenity/private'
import { DemoCreateCategoryDocument } from '@serenity/api/serenity/private'
import { DemoCreateGroupDocument }    from '@serenity/api/serenity/private'

import { CatalogError }               from './errors/catalog.js'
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
      throw new CatalogError(`Ambiguous demo category: ${service.name}`)
    }
    return { service, groupId: owners[0]?.id, categoryId: existing[0]?.id }
  })

export const populate = async (endpoint: URL) => {
  const read = async () =>
    inspect((await execute(endpoint, DemoCatalogDocument, {})).categoryGroups.rows)
  const plan = await read()
  let groupsCreated = 0
  let categoriesCreated = 0
  await plan.reduce(async (previous, item) => {
    await previous
    if (item.categoryId) return
    const { service } = item
    if (!item.groupId) {
      const { createCategoryGroup } = await execute(endpoint, DemoCreateGroupDocument, {
        input: { name: service.group },
      })
      if (!createCategoryGroup.result?.id || createCategoryGroup.errors)
        throw new CatalogError(`Could not create group: ${service.group}`)
      item.groupId = createCategoryGroup.result.id
      groupsCreated += 1
    }

    const { createCategory } = await execute(endpoint, DemoCreateCategoryDocument, {
      input: { name: service.name, groupId: item.groupId },
    })
    if (!createCategory.result?.id || createCategory.errors)
      throw new CatalogError(`Could not create category: ${service.name}`)
    item.categoryId = createCategory.result.id
    categoriesCreated += 1
  }, Promise.resolve())
  const applied = await read()
  if (
    !plan.every(
      (item, index) =>
        item.groupId === applied[index].groupId && item.categoryId === applied[index].categoryId
    )
  )
    throw new CatalogError('Catalog readback does not match the requested services')
  return { groupsCreated, categoriesCreated }
}
