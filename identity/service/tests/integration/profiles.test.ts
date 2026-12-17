import 'reflect-metadata'

import type { GrpcOptions } from '@nestjs/microservices'
import type { identity }    from '@protos/interfaces'

import assert               from 'node:assert/strict'
import { execFile }         from 'node:child_process'
import { once }             from 'node:events'
import { mkdtemp }          from 'node:fs/promises'
import { mkdir }            from 'node:fs/promises'
import { rm }               from 'node:fs/promises'
import { createServer }     from 'node:http'
import { tmpdir }           from 'node:os'
import { join }             from 'node:path'
import { it }               from 'node:test'
import { promisify }        from 'node:util'

import { NestFactory }      from '@nestjs/core'
import { ClientGrpcProxy }  from '@nestjs/microservices'
import { status }           from '@grpc/grpc-js'
import { firstValueFrom }   from 'rxjs'

import { legacyProfiles }   from '@identity/kratos'
import { serverOptions }    from '@protos/identity'
import { clientOptions }    from '@protos/identity'

const run = promisify(execFile)

it('reads private and public profiles through gRPC without scanning Kratos', async (t) => {
  const bindir = (await run('pg_config', ['--bindir'], { encoding: 'utf8' })).stdout.trim()
  const root = await mkdtemp(join(tmpdir(), 'profiles-'))
  t.after(async () => rm(root, { force: true, recursive: true }))
  const data = join(root, 'pg')
  const socket = join(root, 'socket')
  await mkdir(socket)
  const user = 'profiles_test'
  const database = 'profiles_test'
  await run(join(bindir, 'initdb'), ['-D', data, '-U', user, '-A', 'trust', '--no-locale'])
  await run(join(bindir, 'pg_ctl'), [
    '-D',
    data,
    '-l',
    join(root, 'postgres.log'),
    '-o',
    `-k ${socket} -c listen_addresses=''`,
    '-w',
    'start',
  ])
  try {
    Object.assign(process.env, {
      DB_HOST: socket,
      DB_PORT: '5432',
      DB_NAME: database,
      DB_USERNAME: user,
    })

    const { PersistenceModule, importProfiles } = await import('@identity/persistence')
    const { ServiceModule } = await import('../../src/module.js')
    await PersistenceModule.migrate()
    await PersistenceModule.migrate()
    const ids = Array.from({ length: 60 }, (_, index) => String(index + 1).padStart(3, '0'))
    const records = ids.map((id) => ({
      id,
      metadata_public: {
        profile: {
          type: 'specialist',
          personalInformation: { firstName: id, lastName: 'Name' },
          photo: { id: 'portrait' },
          contactInformation: { phone: { number: 'private' } },
          address: { formatted: 'home' },
          website: 'https://example.test',
        },
      },
    }))
    let cycle = false
    const calls: Array<string> = []
    const kratos = createServer((req, res) => {
      const url = new URL(req.url ?? '/', 'http://localhost')
      const token = url.searchParams.get('page_token') ?? ''
      calls.push(token)
      res.setHeader('content-type', 'application/json')
      if (cycle) res.setHeader('link', '</admin/identities?page_token=next>; rel="next"')
      if (url.searchParams.has('page_token')) {
        res.end(
          JSON.stringify([
            ...records.slice(30),
            { id: 'unknown', traits: { email: 'specialist@example.test' } },
          ])
        )
      } else {
        res.setHeader('link', '</admin/identities?page_token=next>; rel="next"')
        res.end(JSON.stringify(records.slice(0, 30)))
      }
    })
    kratos.listen(0, '127.0.0.1')
    await once(kratos, 'listening')
    const address = kratos.address()
    assert.ok(address && typeof address !== 'string')
    process.env.KRATOS_ADMIN_URL = `http://127.0.0.1:${address.port}/`
    try {
      await importProfiles(legacyProfiles())
      records[0].metadata_public.profile.personalInformation.firstName = 'obsolete'
      await importProfiles(legacyProfiles())
      assert.deepEqual(calls, ['', 'next', '', 'next'])
      cycle = true
      await assert.rejects(importProfiles(legacyProfiles()), /Invalid Kratos page token/)
    } finally {
      kratos.close()
      delete process.env.KRATOS_ADMIN_URL
    }

    const url = `unix:${join(root, 'rpc.sock')}`
    const app = await NestFactory.createMicroservice<GrpcOptions>(ServiceModule, {
      ...serverOptions,
      options: { ...serverOptions.options, url },
      abortOnError: false,
      logger: false,
    })
    const proxy = new ClientGrpcProxy({ ...clientOptions.options, url })
    try {
      await app.listen()
      const client = proxy.getService<identity.IdentityService>('IdentityService')
      const list = async (input: identity.GetUsersRequest) => firstValueFrom(client.getUsers(input))
      await Promise.all(
        ['001', '060'].map(async (identityId) => {
          const own = await firstValueFrom(client.getOwnProfile({ identityId }))
          assert.equal(own.id, identityId)
          assert.equal(own.profile?.personalInformation?.firstName, identityId)
          assert.equal(own.profile.contactInformation?.phone?.number, 'private')
          assert.equal(own.profile.address?.formatted, 'home')
          assert.equal(own.email, undefined)
        })
      )
      const reversed = ids.toReversed()
      const batch = await list({ filters: { id: [...reversed, 'unknown', '001'] } })
      assert.deepEqual(
        batch.rows?.map((row) => row.id),
        reversed
      )
      for (const row of batch.rows ?? []) {
        assert.equal(row.profile?.contactInformation, undefined)
        assert.equal(row.profile?.address, undefined)
        assert.equal(row.profile?.photo?.id, 'portrait')
        assert.equal(row.email, undefined)
      }
      await Promise.all(
        [['unknown'], []].map(async (id) => {
          assert.deepEqual((await list({ filters: { id } })).rows, [])
        })
      )
      const missing = await firstValueFrom(client.getOwnProfile({ identityId: 'unknown' }))
      assert.equal(missing.id, 'unknown')
      assert.equal(missing.profile, undefined)
      const first = await list({})
      assert.equal(first.nextCursor, '024')
      assert.equal(first.pageInfo?.hasNext, true)
      const second = await list({ after: first.nextCursor })
      assert.equal(second.nextCursor, '048')
      const last = await list({ after: second.nextCursor })
      assert.equal(last.pageInfo?.hasNext, false)
      assert.equal(last.nextCursor, undefined)
      const pages = [first, second, last]
      assert.deepEqual(
        pages.map((page) => page.rows?.length),
        [24, 24, 12]
      )
      assert.deepEqual(
        pages.flatMap((page) => page.rows ?? []).map((row) => row.id),
        ids
      )
      assert.deepEqual(
        (await list({ after: '023', pager: { take: 1 } })).rows?.map((row) => row.id),
        ['024']
      )
      await Promise.all(
        [
          { pager: { take: -1 } },
          { pager: { take: 101 } },
          { pager: { offset: 48 } },
          { filters: { id: ids }, after: '024' },
        ].map(async (input) => assert.rejects(list(input), { code: status.INVALID_ARGUMENT }))
      )
    } finally {
      proxy.close()
      await app.close()
    }
  } finally {
    await run(join(bindir, 'pg_ctl'), ['-D', data, '-m', 'fast', '-w', 'stop'])
  }
})
