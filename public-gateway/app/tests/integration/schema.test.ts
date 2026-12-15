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

it('exposes search and the current user without catalog administration', async (t) => {
  const app = await NestFactory.create(ApplicationModule, {
    abortOnError: false,
    logger: false,
  })
  t.after(async () => app.close())
  await app.init()

  const { schema } = app.get(GraphQLSchemaHost)
  const operation = parse(`
    query Storefront {
      me { id }
      search {
        projects(query: "") { rows { id } }
        specialists(query: "") { rows { id } }
      }
    }
  `)
  assert.deepEqual(validate(schema, operation), [])
  const mutations = schema.getMutationType()?.getFields()
  for (const action of ['create', 'update', 'delete']) {
    assert.equal(mutations?.[`${action}Category`], undefined)
    assert.equal(mutations?.[`${action}CategoryGroup`], undefined)
  }

  const path = fileURLToPath(new URL('../../schema.gql', import.meta.url))
  t.assert.fileSnapshot(`${printSchema(lexicographicSortSchema(schema))}\n`, path, {
    serializers: [String],
  })
})
