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

const run = promisify(execFile)

it('adopts legacy file and upload rows and confirms uploads without storing signed read URLs', async (t) => {
  const bindir = (await run('pg_config', ['--bindir'], { encoding: 'utf8' })).stdout.trim()
  const root = await mkdtemp(join(tmpdir(), 'files-'))
  t.after(async () => rm(root, { force: true, recursive: true }))
  const data = join(root, 'pg')
  const socket = join(root, 'socket')
  await mkdir(socket)
  const user = 'files_test'
  const database = 'files_test'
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
    const { ApplicationModule, FileQueriesService, UploadService } =
      await import('../../src/index.js')
    const { UploadEntityRepository } = await import('@files/persistence')
    const { FileStorage } = await import('../../src/services/file-storage.js')
    const { PersistenceModule } = await import('@files/persistence')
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
    const fields = [{ key: 'Content-Type', value: 'image/png' }]
    const storage = {
      createUpload: async () => ({ url: 'https://storage.example/file?sig=test' }),
      confirmUpload: async () => undefined,
      objectUrl: () => 'https://storage.example/file',
      readUrl: async (_key: string, url: string) => url,
    }
    const verifyStorage = async (existing: boolean) => {
      await run(join(bindir, 'createdb'), [...connection, database])
      if (existing) {
        await sql(`create table file(id uuid primary key, version integer not null default 0,
          name varchar not null, url varchar not null, type varchar not null,
          "createdAt" timestamp not null default now(), "updatedAt" timestamp not null default now());
          create table upload(like file including all, fields jsonb not null);
          insert into upload(id,version,name,url,type,fields) values
            ('11111111-1111-4111-8111-111111111111',7,'img.png','https://storage.example/file?sig=test',
            'image/png','[{"key":"Content-Type","value":"image/png"}]');
          insert into file(id,version,name,url,type) values
            ('22222222-2222-4222-8222-222222222222',3,'old.png','https://storage.example/old','image/png')`)
      }
      const createApp = async () =>
        Test.createTestingModule({ imports: [ApplicationModule] })
          .overrideProvider(FileStorage)
          .useValue(storage)
          .compile()
      await PersistenceModule.migrate()
      await PersistenceModule.migrate()
      const app = await createApp()
      const replica = await createApp()
      try {
        await Promise.all([app.init(), replica.init()])
        const uploads = app.get(UploadService)
        const repository = app.get(UploadEntityRepository)
        const read = replica.get(FileQueriesService)
        const ownerId = randomUUID()
        if (existing) {
          assert.equal((await repository.getById(id)).version, 7)
          assert.deepEqual((await repository.getById(id)).fields, fields)
          assert.equal(await uploads.confirm({ id, ownerId }), null)
          const legacy = await read.findAll({ id: ['22222222-2222-4222-8222-222222222222'] })
          assert.equal(legacy.rows[0].version, 3)
        } else {
          assert.deepEqual((await read.findAll()).rows, [])
        }
        const fileId = randomUUID()
        const upload = await uploads.create({
          id: fileId,
          ownerId,
          name: 'img.png',
          type: 'image/png',
        })
        assert.ok(new URL(upload.url).search)
        assert.equal(new URL((await repository.getById(fileId)).url).search, '')
        assert.equal(await read.ownsImages(ownerId, [fileId]), false)
        await assert.rejects(
          uploads.create({
            id: fileId,
            ownerId: randomUUID(),
            name: 'other.png',
            type: 'image/png',
          })
        )
        assert.equal((await repository.getById(fileId)).ownerId, ownerId)
        assert.equal(await uploads.confirm({ id: fileId, ownerId: randomUUID() }), null)
        await uploads.confirm({ id: fileId, ownerId })
        await replica.get(UploadService).confirm({ id: fileId, ownerId })
        assert.equal(await read.ownsImages(ownerId, [fileId]), true)
        assert.equal(await read.ownsImages(ownerId, [fileId, randomUUID()]), false)
        assert.equal(await read.ownsImages(randomUUID(), [fileId]), false)
        const result = await read.findAll({ id: [fileId] })
        assert.deepEqual(
          result.rows.map((file) => [file.id, file.name, file.type, file.url]),
          [[fileId, 'img.png', 'image/png', 'https://storage.example/file']]
        )
        assert.equal(result.pageInfo.hasNext, false)
        assert.deepEqual((await read.findAll({ id: [randomUUID()] })).rows, [])
        await assert.rejects(uploads.confirm({ id: randomUUID(), ownerId }), {
          name: 'UploadEntityNotFoundError',
        })
        assert.equal(await sql('select count(*) from files_mikro_orm_migrations'), '2')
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
