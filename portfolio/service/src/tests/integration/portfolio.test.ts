import 'reflect-metadata'

import assert         from 'node:assert/strict'
import { execFile }   from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { mkdtemp }    from 'node:fs/promises'
import { mkdir }      from 'node:fs/promises'
import { rm }         from 'node:fs/promises'
import { tmpdir }     from 'node:os'
import { join }       from 'node:path'
import { it }         from 'node:test'
import { promisify }  from 'node:util'

import { Test }       from '@nestjs/testing'
import { of }         from 'rxjs'

const run = promisify(execFile)

it('preserves legacy image lists and combines portfolio and owner filters', async (t) => {
  const bindir = (await run('pg_config', ['--bindir'], { encoding: 'utf8' })).stdout.trim()
  const root = await mkdtemp(join(tmpdir(), 'portfolio-'))
  t.after(async () => rm(root, { force: true, recursive: true }))
  const data = join(root, 'pg')
  const socket = join(root, 'socket')
  await mkdir(socket)
  const user = 'portfolio_test'
  const database = 'portfolio_test'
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
    const { EditPortfolio, ReadPortfolio } = await import('@portfolio/application')
    const { ServiceModule } = await import('../../module.js')
    const { PersistenceModule } = await import('@portfolio/persistence')
    const { ImageOwnership } = await import('@protos/files/images')
    const { identityClient } = await import('../../infrastructure/identity.js')
    const connection = ['-h', socket, '-U', user]
    const sql = async (query: string) =>
      (
        await run(
          join(bindir, 'psql'),
          ['-XAt', '-v', 'ON_ERROR_STOP=1', ...connection, '-d', database, '-c', query],
          { encoding: 'utf8' }
        )
      ).stdout.trim()
    const id = '11111111-1111-4111-8111-111111111111'
    const owner = '22222222-2222-4222-8222-222222222222'
    const verifyStorage = async (existing: boolean) => {
      await run(join(bindir, 'createdb'), [...connection, database])
      if (existing) {
        await sql(`create table portfolio(id uuid primary key, version integer not null default 0,
          "userId" varchar not null, name varchar not null, images text,
          "createdAt" timestamp not null default now(), "updatedAt" timestamp not null default now());
          insert into portfolio(id,version,"userId",name,images) values
          ('11111111-1111-4111-8111-111111111111',7,'22222222-2222-4222-8222-222222222222','Legacy','a,b'),
          ('33333333-3333-4333-8333-333333333333',0,'other','No images',null)`)
      }
      let active = true
      const createApp = async () =>
        Test.createTestingModule({ imports: [ServiceModule] })
          .overrideProvider(identityClient)
          .useValue({
            getService: () => ({
              getUsers: ({ filters }: { filters: { id: Array<string> } }) =>
                of({
                  rows: filters.id.map((account) => ({
                    id: account,
                    profile: { type: account === 'buyer' || !active ? 'customer' : 'specialist' },
                  })),
                }),
            }),
          })
          .overrideProvider(ImageOwnership)
          .useValue({
            owns: async (account: string, ids: Array<string>) =>
              account === owner && !ids.includes('foreign'),
          })
          .compile()
      await PersistenceModule.migrate()
      await PersistenceModule.migrate()
      const app = await createApp()
      const replica = await createApp()
      try {
        await Promise.all([app.init(), replica.init()])
        const writes = app.get(EditPortfolio)
        await assert.rejects(writes.create({ id, userId: 'buyer', name: 'Buyer', images: [] }))
        const reads = replica.get(ReadPortfolio)
        if (!existing) {
          await assert.rejects(
            writes.create({ id, userId: owner, name: 'Invalid', images: ['foreign'] })
          )
          assert.deepEqual((await reads.findAll()).rows, [])
          await writes.create({ id, userId: owner, name: 'New', images: ['a', 'b'] })
        } else {
          assert.equal((await reads.findAll({ userId: ['other'] })).rows[0].images, null)
        }
        await assert.rejects(writes.create({ id, userId: 'other', name: 'Other', images: [] }))
        assert.deepEqual((await reads.findAll({ id: [id], userId: [owner] })).rows[0].images, [
          'a',
          'b',
        ])
        assert.deepEqual((await reads.findAll({ id: [id], userId: ['other'] })).rows, [])
        await assert.rejects(writes.update({ id, userId: 'other', name: 'Other', images: [] }))
        await assert.rejects(
          writes.update({ id, userId: owner, name: 'Other', images: ['foreign'] })
        )
        active = false
        await assert.rejects(writes.update({ id, userId: owner, name: 'Revoked', images: [] }), {
          name: 'PortfolioAccessDeniedError',
        })
        assert.deepEqual((await reads.findAll({ id: [id] })).rows[0].images, ['a', 'b'])
        active = true
        const updated = await writes.update({
          id,
          userId: owner,
          name: 'Renamed',
          images: ['z', 'x', 'z'],
        })
        assert.equal(updated.version, existing ? 8 : 2)
        assert.equal(updated.userId, owner)
        assert.equal(
          await sql("select images from portfolio where id='11111111-1111-4111-8111-111111111111'"),
          'z,x,z'
        )
        const result = await reads.findAll({ id: [id] })
        assert.deepEqual(result.rows[0].images, ['z', 'x', 'z'])
        assert.equal(result.pageInfo.hasNext, false)
        await writes.update({ id, userId: owner, name: 'Empty', images: [] })
        assert.deepEqual((await reads.findAll({ id: [id] })).rows[0].images, [])
        await assert.rejects(
          writes.update({ id: randomUUID(), userId: owner, name: 'Missing', images: [] }),
          { name: 'PortfolioNotFoundError' }
        )
        assert.equal(await sql('select count(*) from portfolio_mikro_orm_migrations'), '1')
      } finally {
        await Promise.all([app.close(), replica.close()])
      }
      await run(join(bindir, 'dropdb'), [...connection, database])
    }
    await verifyStorage(false)
    await verifyStorage(true)
  } finally {
    await run(join(bindir, 'pg_ctl'), ['-D', data, '-m', 'fast', '-w', 'stop'])
  }
})
