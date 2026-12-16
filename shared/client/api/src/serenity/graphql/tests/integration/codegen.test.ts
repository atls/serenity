import assert            from 'node:assert/strict'
import { mkdir }         from 'node:fs/promises'
import { mkdtemp }       from 'node:fs/promises'
import { readFile }      from 'node:fs/promises'
import { rm }            from 'node:fs/promises'
import { writeFile }     from 'node:fs/promises'
import { tmpdir }        from 'node:os'
import { join }          from 'node:path'
import { it }            from 'node:test'

import { generate }      from '@graphql-codegen/cli'

import { gatewayConfig } from '../../codegen.config.js'
import privateConfig     from '../../private/codegen.config.js'
import publicConfig      from '../../public/codegen.config.js'

async function generateSdk(config: typeof publicConfig) {
  const outputs = await generate({ ...config, silent: true }, false)
  assert.ok(outputs)
  assert.equal(outputs.length, 1)
  return outputs[0]
}

for (const [gateway, config] of Object.entries({ public: publicConfig, private: privateConfig })) {
  it(`keeps the checked-in ${gateway} operations in sync with the gateway schema`, async () => {
    const output = await generateSdk(config)
    assert.equal(await readFile(output.filename, 'utf8'), output.content, 'Run yarn codegen')
  })
}

it('isolates private mutations and drops the operations of a disconnected module', async (t) => {
  const directory = await mkdtemp(join(tmpdir(), 'serenity-graphql-'))
  t.after(async () => rm(directory, { recursive: true, force: true }))
  const catalog = join(directory, 'catalog')
  const projects = join(directory, 'contexts/collaboration/client')
  const write = async (workspace: string, operation: string, source: string) => {
    const folder = join(workspace, 'src/api', operation)
    await mkdir(folder, { recursive: true })
    await writeFile(join(folder, 'query.graphql'), source)
  }
  const compile = async (gateway: 'private' | 'public', modules: Array<string>) => {
    const config = gatewayConfig(gateway, directory, modules, directory)
    const output = await generateSdk(config)
    return output.content
  }

  const mutation =
    'mutation CreateCategory($input: CreateCategoryInput!) { createCategory(input: $input) { result { id } } }'
  await write(catalog, 'serenity/private/create', mutation)
  await write(catalog, 'serenity/public/list', 'query Catalog { categories { rows { id } } }')
  await write(projects, 'serenity/public/list', 'query Projects { projects { rows { id } } }')
  await write(projects, 'other/public/create', mutation)
  await write(projects, 'serenity/public/tests/create', mutation)

  const cabinet = join(directory, 'applications/cabinet/entrypoints/renderer')
  await mkdir(join(cabinet, 'src'), { recursive: true })
  await writeFile(
    join(cabinet, 'src/operation.ts'),
    "import { gql } from 'graphql-tag'; export const operation = gql`query Cabinet { me { id } }`"
  )
  const modules = [catalog, projects, cabinet]
  const admin = await compile('private', modules)
  assert.match(admin, /CreateCategoryDocument/)
  assert.doesNotMatch(admin, /CatalogDocument|ProjectsDocument/)
  const storefront = await compile('public', modules)
  assert.match(storefront, /CatalogDocument/)
  assert.match(storefront, /ProjectsDocument/)
  assert.match(storefront, /CabinetDocument/)
  assert.doesNotMatch(admin, /CabinetDocument/)
  assert.doesNotMatch(storefront, /CreateCategoryDocument/)
  const remaining = await compile('public', [projects])
  assert.doesNotMatch(remaining, /CatalogDocument/)
  assert.match(remaining, /ProjectsDocument/)
  assert.doesNotMatch(await compile('private', [projects]), /CreateCategoryDocument/)

  await write(projects, 'serenity/public/create', mutation)
  await assert.rejects(compile('public', modules), /createCategory|CreateCategoryInput/)
  await rm(join(projects, 'src/api/serenity/public/create/query.graphql'))
  await writeFile(
    join(projects, 'src/operation.ts'),
    `import { gql } from 'graphql-tag'; export const operation = gql\`${mutation}\``
  )
  await assert.rejects(compile('public', modules), /createCategory|CreateCategoryInput/)
})
