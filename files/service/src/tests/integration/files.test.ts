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
    const { ReadFiles, Uploads } = await import('@files/application')
    const { UploadRepository, PersistenceModule } = await import('@files/persistence')
    const { ServiceModule } = await import('../../module.js')
    const { StorageDisk } = await import('@nestjs/storage')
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
    let contentType = 'image/png'
    let checks = 0
    const storage = {
      signedUpload: async () => ({ url: 'https://storage.example/file?sig=test' }),
      stat: async () => {
        checks += 1
        return { contentType }
      },
      signedUrl: async () => 'https://storage.example/file?sig=read',
    }
    Object.assign(process.env, {
      S3_ENDPOINT: 'https://storage.example',
      S3_REGION: 'us-east-1',
      FILES_BUCKET: 'test',
      AWS_ACCESS_KEY_ID: randomUUID(),
      AWS_SECRET_ACCESS_KEY: randomUUID(),
    })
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
        Test.createTestingModule({ imports: [ServiceModule] })
          .overrideProvider(StorageDisk)
          .useValue(storage)
          .compile()
      await PersistenceModule.migrate()
      await PersistenceModule.migrate()
      const app = await createApp()
      const replica = await createApp()
      try {
        await Promise.all([app.init(), replica.init()])
        const uploads = app.get(Uploads)
        const repository = app.get(UploadRepository)
        const read = replica.get(ReadFiles)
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
        const initialChecks = checks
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
        assert.equal(checks, initialChecks)
        contentType = 'image/gif'
        await assert.rejects(uploads.confirm({ id: fileId, ownerId }), /content type/)
        assert.equal(await read.ownsImages(ownerId, [fileId]), false)
        contentType = 'image/png'
        await uploads.confirm({ id: fileId, ownerId })
        assert.equal(
          await sql("select url from file where name = 'img.png'"),
          'https://storage.example/file'
        )
        await replica.get(Uploads).confirm({ id: fileId, ownerId })
        assert.equal(await read.ownsImages(ownerId, [fileId]), true)
        assert.equal(await read.ownsImages(ownerId, [fileId, randomUUID()]), false)
        assert.equal(await read.ownsImages(randomUUID(), [fileId]), false)
        const result = await read.findAll({ id: [fileId] })
        assert.deepEqual(
          result.rows.map((file) => [file.id, file.name, file.type, file.url]),
          [[fileId, 'img.png', 'image/png', 'https://storage.example/file?sig=read']]
        )
        assert.equal(result.pageInfo.hasNext, false)
        assert.deepEqual((await read.findAll({ id: [randomUUID()] })).rows, [])
        await assert.rejects(uploads.confirm({ id: randomUUID(), ownerId }), {
          name: 'UploadNotFoundError',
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
