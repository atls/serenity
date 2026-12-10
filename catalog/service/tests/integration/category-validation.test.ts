import 'reflect-metadata'

import type { CreateCategoryCommand } from '@catalog/application'
import type { GrpcOptions }           from '@nestjs/microservices'
import type { Observable }            from 'rxjs'

import assert                         from 'node:assert/strict'
import { mkdtemp }                    from 'node:fs/promises'
import { rm }                         from 'node:fs/promises'
import { tmpdir }                     from 'node:os'
import { join }                       from 'node:path'
import { it }                         from 'node:test'
import { fileURLToPath }              from 'node:url'

import { ClientGrpcProxy }            from '@nestjs/microservices'
import { Transport }                  from '@nestjs/microservices'
import { Test }                       from '@nestjs/testing'
import { status }                     from '@grpc/grpc-js'
import { firstValueFrom }             from 'rxjs'

import { CategoryService }            from '@catalog/application'

import { CategoryController }         from '../../src/controllers/CategoryController.js'

interface CategoryClient {
  createCategory: (input: { groupId: string; name: string }) => Observable<{
    errors?: { groupId?: string; name?: string }
    result?: { id: string; name: string }
  }>
}

it('returns protobuf field errors without invoking the command and preserves other failures', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'catalog-grpc-'))
  const create = t.mock.fn(async (command: CreateCategoryCommand) => {
    if (command.name === 'Unavailable') {
      throw new Error('Storage unavailable')
    }

    return command
  })
  const options: GrpcOptions = {
    transport: Transport.GRPC,
    options: {
      package: 'catalog',
      protoPath: fileURLToPath(
        new URL('../../../../protos/catalog/catalog.proto', import.meta.url)
      ),
      url: `unix:${join(root, 'rpc.sock')}`,
    },
  }
  const testingModule = await Test.createTestingModule({
    controllers: [CategoryController],
    providers: [{ provide: CategoryService, useValue: { create } }],
  }).compile()
  const app = testingModule.createNestMicroservice({ ...options, logger: false })
  const proxy = new ClientGrpcProxy(options.options)
  t.after(async () => {
    proxy.close()
    await app.close()
    await rm(root, { force: true, recursive: true })
  })
  await app.listen()
  const client = proxy.getService<CategoryClient>('CatalogService')
  const invalid = await firstValueFrom(client.createCategory({ groupId: 'invalid', name: '' }))
  assert.match(invalid.errors?.name ?? '', /longer than or equal to 1/)
  assert.match(invalid.errors?.groupId ?? '', /must be a UUID/)
  assert.equal(invalid.result, undefined)
  assert.equal(create.mock.callCount(), 0)

  const groupId = 'c0bf0042-c37b-4a2a-a58a-38f468f9e446'
  const valid = await firstValueFrom(client.createCategory({ groupId, name: 'Books' }))
  assert.ok(valid.result?.id)
  assert.equal(valid.result.name, 'Books')
  assert.equal(valid.errors, undefined)
  assert.equal(create.mock.callCount(), 1)
  assert.equal(create.mock.calls[0].arguments[0].groupId, groupId)

  await assert.rejects(firstValueFrom(client.createCategory({ groupId, name: 'Unavailable' })), {
    code: status.UNKNOWN,
    details: 'Internal server error',
  })
})
