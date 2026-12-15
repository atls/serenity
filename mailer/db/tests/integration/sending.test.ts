import 'reflect-metadata'

import assert        from 'node:assert/strict'
import { execFile }  from 'node:child_process'
import { mkdtemp }   from 'node:fs/promises'
import { mkdir }     from 'node:fs/promises'
import { rm }        from 'node:fs/promises'
import { tmpdir }    from 'node:os'
import { join }      from 'node:path'
import { it }        from 'node:test'
import { promisify } from 'node:util'

import { MikroORM }  from '@mikro-orm/core'
import { Test }      from '@nestjs/testing'

const run = promisify(execFile)

it('adopts populated sending storage and initializes a fresh database without replaying destructive migrations', async (t) => {
  const bindir = (await run('pg_config', ['--bindir'])).stdout.trim()
  const root = await mkdtemp(join(tmpdir(), 'mailer-'))
  t.after(async () => rm(root, { recursive: true, force: true }))
  const data = join(root, 'pg')
  const socket = join(root, 'socket')
  await mkdir(socket)
  await run(join(bindir, 'initdb'), ['-D', data, '-U', 'mailer_test', '-A', 'trust', '--no-locale'])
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
  const verifyDatabase = async (database: 'existing' | 'fresh'): Promise<void> => {
    await run(join(bindir, 'createdb'), ['-h', socket, '-U', 'mailer_test', database])
    // A private socket and cluster, never the developer's configured DB_HOST.
    const sql = async (query: string): Promise<string> => {
      const { stdout } = await run(join(bindir, 'psql'), [
        '-XAt',
        '-v',
        'ON_ERROR_STOP=1',
        '-h',
        socket,
        '-U',
        'mailer_test',
        '-d',
        database,
        '-c',
        query,
      ])
      return stdout.trim()
    }
    if (database === 'existing') {
      await sql(`create table sending (id uuid primary key default gen_random_uuid(), email varchar not null,
          template varchar not null, payload jsonb not null, "createdAt" timestamp not null default now(), "updatedAt" timestamp not null default now());
          insert into sending(id,email,template,payload) values ('11111111-1111-4111-8111-111111111111','seed@example.test','reset-password','{"seed":true}')`)
    }
    const { DbModule, SendingRepository } = await import('../../src/index.js')
    const { mailerDatabaseConfig, createMailerDatabaseConfig } = await import('../../src/config.js')
    const isolatedConfig = createMailerDatabaseConfig({
      DB_HOST: socket,
      DB_PORT: '5432',
      DB_USERNAME: 'mailer_test',
      DB_NAME: database,
    })
    const createApp = async () =>
      Test.createTestingModule({ imports: [DbModule] })
        .overrideModule(mailerDatabaseConfig)
        .useModule(isolatedConfig)
        .compile()
    const job = await createApp()
    try {
      await job.get(MikroORM).migrator.up()
      await job.get(MikroORM).migrator.up()
    } finally {
      await job.close()
    }
    const app = await createApp()
    const replica = await createApp()
    try {
      await Promise.all([app.init(), replica.init()])
      const repo = app.get(SendingRepository)
      if (database === 'existing')
        assert.deepEqual((await repo.findOne('11111111-1111-4111-8111-111111111111')).payload, {
          seed: true,
        })
      const payload = { email: { address: 'test@example.test' }, resetToken: 'test-token' }
      const saved = await repo.save({
        email: 'test@example.test',
        template: 'reset-password',
        payload,
      })
      assert.match(saved.id, /^[0-9a-f-]{36}$/)
      assert.deepEqual((await replica.get(SendingRepository).findOne(saved.id)).payload, payload)
      assert.equal(await sql('select count(*) from mailer_mikro_orm_migrations'), '1')
    } finally {
      await Promise.all([app.close(), replica.close()])
    }
  }
  try {
    await verifyDatabase('fresh')
    await verifyDatabase('existing')
  } finally {
    await run(join(bindir, 'pg_ctl'), ['-D', data, '-m', 'fast', '-w', 'stop'])
  }
})
