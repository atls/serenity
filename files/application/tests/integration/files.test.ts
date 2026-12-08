import 'reflect-metadata'

import assert           from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { randomUUID }   from 'node:crypto'
import { mkdtemp }      from 'node:fs/promises'
import { mkdir }        from 'node:fs/promises'
import { rm }           from 'node:fs/promises'
import { tmpdir }       from 'node:os'
import { join }         from 'node:path'
import { it }           from 'node:test'

import { Test }         from '@nestjs/testing'

it('adopts legacy file and upload rows and confirms uploads without storing signed read URLs', async (t) => {
  const bindir = execFileSync('pg_config', ['--bindir'], { encoding: 'utf8' }).trim()
  const root = await mkdtemp(join(tmpdir(), 'files-'))
  t.after(() => rm(root, { force: true, recursive: true }))
  const data = join(root, 'pg')
  const socket = join(root, 'socket')
  await mkdir(socket)
  const user = 'files_test'
  const database = 'files_test'
  execFileSync(join(bindir, 'initdb'), ['-D', data, '-U', user, '-A', 'trust', '--no-locale'])
  execFileSync(join(bindir, 'pg_ctl'), [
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
      GCS_BUCKET: 'fixture-bucket',
    })
    const { ApplicationModule, FileQueriesService, UploadService } =
      await import('../../src/index.js')
    const { UploadEntityRepository } = await import('@files/persistence')
    const { SignedUrlSigner } = await import('@atls/nestjs-signed-url')
    const { MikroORM } = await import('@mikro-orm/core')
    const connection = ['-h', socket, '-U', user]
    const sql = (query: string) =>
      execFileSync(
        join(bindir, 'psql'),
        ['-XAt', '-v', 'ON_ERROR_STOP=1', ...connection, '-d', database, '-c', query],
        { encoding: 'utf8' }
      ).trim()
    const id = '11111111-1111-4111-8111-111111111111'
    const fields = [{ key: 'Content-Type', value: 'image/png' }]
    const signer = {
      generateWriteUrl: async (bucket: string) => {
        assert.equal(bucket, 'fixture-bucket')
        return { url: 'https://storage.example/file?sig=test' }
      },
    }
    for (const existing of [false, true]) {
      execFileSync(join(bindir, 'createdb'), [...connection, database])
      if (existing) {
        sql(`create table file(id uuid primary key, version integer not null default 0,
          name varchar not null, url varchar not null, type varchar not null,
          "createdAt" timestamp not null default now(), "updatedAt" timestamp not null default now());
          create table upload(like file including all, fields jsonb not null);
          insert into upload(id,version,name,url,type,fields) values
            ('11111111-1111-4111-8111-111111111111',7,'img.png','https://storage.example/file?sig=test',
            'image/png','[{"key":"Content-Type","value":"image/png"}]');
          insert into file(id,version,name,url,type) values
            ('22222222-2222-4222-8222-222222222222',3,'old.png','https://storage.example/old','image/png')`)
      }
      const app = await Test.createTestingModule({ imports: [ApplicationModule] })
        .overrideProvider(SignedUrlSigner)
        .useValue(signer)
        .compile()
      try {
        await app.init()
        await app.get(MikroORM).migrator.up()
        const uploads = app.get(UploadService)
        const repository = app.get(UploadEntityRepository)
        const read = app.get(FileQueriesService)
        if (existing) {
          assert.equal((await repository.getById(id)).version, 7)
          const legacy = await read.findAll({ id: ['22222222-2222-4222-8222-222222222222'] })
          assert.equal(legacy.rows[0].version, 3)
        } else {
          assert.deepEqual((await read.findAll()).rows, [])
          await uploads.create({ id, name: 'img.png', type: 'image/png' })
        }
        assert.deepEqual((await repository.getById(id)).fields, existing ? fields : [])
        await uploads.confirm({ id })
        const result = await read.findAll({ id: [id] })
        assert.deepEqual(
          result.rows.map((file) => [file.id, file.name, file.type, file.url]),
          [[id, 'img.png', 'image/png', 'https://storage.example/file']]
        )
        assert.equal(result.pageInfo.hasNext, false)
        assert.deepEqual((await read.findAll({ id: [randomUUID()] })).rows, [])
        await assert.rejects(uploads.confirm({ id: randomUUID() }), {
          name: 'UploadEntityNotFoundError',
        })
        assert.equal(sql('select count(*) from files_mikro_orm_migrations'), '1')
      } finally {
        await app.close()
      }
      execFileSync(join(bindir, 'dropdb'), [...connection, database])
    }
  } finally {
    execFileSync(join(bindir, 'pg_ctl'), ['-D', data, '-m', 'fast', '-w', 'stop'])
  }
})
