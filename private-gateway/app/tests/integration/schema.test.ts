import 'reflect-metadata'

import assert                      from 'node:assert/strict'
import { it }                      from 'node:test'
import { fileURLToPath }           from 'node:url'

import { NestFactory }             from '@nestjs/core'
import { GraphQLSchemaHost }       from '@nestjs/graphql'
import { lexicographicSortSchema } from 'graphql'
import { parse }                   from 'graphql'
import { printSchema }             from 'graphql'
import { validate }                from 'graphql'

import { ApplicationModule }       from '../../src/module.js'

it('exposes catalog administration without public user or search queries', async (t) => {
  const app = await NestFactory.create(ApplicationModule, {
    abortOnError: false,
    logger: false,
  })
  t.after(async () => app.close())
  await app.init()

  const { schema } = app.get(GraphQLSchemaHost)
  const operation = parse(`
    mutation ManageCatalog(
      $create: CreateCategoryInput!
      $update: UpdateCategoryInput!
      $delete: DeleteCategoryInput!
      $createGroup: CreateCategoryGroupInput!
      $updateGroup: UpdateCategoryGroupInput!
      $deleteGroup: DeleteCategoryGroupInput!
    ) {
      createCategory(input: $create) { result { id } }
      updateCategory(input: $update) { result { id } }
      deleteCategory(input: $delete) { errors { id } }
      createCategoryGroup(input: $createGroup) { result { id } }
      updateCategoryGroup(input: $updateGroup) { result { id } }
      deleteCategoryGroup(input: $deleteGroup) { errors { id } }
    }
  `)
  assert.deepEqual(validate(schema, operation), [])
  const queries = schema.getQueryType()?.getFields()
  assert.equal(queries?.me, undefined)
  assert.equal(queries?.search, undefined)

  const path = fileURLToPath(new URL('../../schema.gql', import.meta.url))
  t.assert.fileSnapshot(`${printSchema(lexicographicSortSchema(schema))}\n`, path, {
    serializers: [String],
  })
})
