import 'reflect-metadata'

import assert              from 'node:assert/strict'
import { execFileSync }    from 'node:child_process'
import { randomUUID }      from 'node:crypto'
import { mkdtemp }         from 'node:fs/promises'
import { mkdir }           from 'node:fs/promises'
import { rm }              from 'node:fs/promises'
import { tmpdir }          from 'node:os'
import { join }            from 'node:path'
import { it }              from 'node:test'

import { Test }            from '@nestjs/testing'
import { of }              from 'rxjs'

import { FormOfWork }      from '@collaboration/domain'
import { BeginningOfWork } from '@collaboration/domain'

it('creates a project and a linked specialist reply with its discussion', async (t) => {
  const bindir = execFileSync('pg_config', ['--bindir'], { encoding: 'utf8' }).trim()
  const root = await mkdtemp(join(tmpdir(), 'collab-'))
  t.after(() => rm(root, { force: true, recursive: true }))
  const data = join(root, 'pg')
  const socket = join(root, 'socket')
  await mkdir(socket)
  const user = 'collab_test'
  const database = 'collab_test'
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
    })
    execFileSync(join(bindir, 'createdb'), ['-h', socket, '-U', user, database])
    const {
      ApplicationModule,
      CreateProjectCommand,
      CustomerService,
      ProjectService,
      SpecialistService,
      ReplyQueriesService,
    } = await import('../../src/index.js')
    const events: string[] = []
    const app = await Test.createTestingModule({ imports: [ApplicationModule] })
      .overrideProvider('SEARCH_EVENTS_CLIENT')
      .useValue({
        emit: (topic: string) => {
          events.push(topic)
          return of(undefined)
        },
      })
      .compile()
    try {
      await app.init()
      const customerId = randomUUID()
      const specialistId = randomUUID()
      await app.get(SpecialistService).update({
        id: specialistId,
        formOfWork: FormOfWork.company,
        companyName: 'Acme',
        numberOfEmployees: '4',
        mainSpecialisation: ['tiles'],
        additionalSpecialisation: [],
        description: 'Example',
      })
      const project = await app.get(CustomerService).createProject(
        Object.assign(new CreateProjectCommand(), {
          customerId,
          name: 'Home',
          categoryId: 'category',
          photos: ['a', 'b'],
          address: 'Street',
          beginningOfWork: BeginningOfWork.soon,
          budget: 50,
          legalEntitiesOnly: false,
          worksheet: '{}',
          description: 'Example',
        })
      )
      assert.equal(project.id, 'P000001')
      const reply = await app
        .get(ProjectService)
        .addReply({ projectId: project.id, specialistId, message: 'Available' })
      const result = await app
        .get(ReplyQueriesService)
        .findAll({ offset: 0, take: 1 }, { projectId: [project.id], specialistId: [specialistId] })
      assert.equal(result.rows.length, 1)
      assert.equal(result.rows[0].id, reply.id)
      assert.equal(result.rows[0].discussion.messages[0].content, 'Available')
      assert.equal(result.pageInfo.hasNext, false)
      assert.deepEqual(events, [
        'collaboration/specialist-updated',
        'collaboration/project-created',
      ])
    } finally {
      await app.close()
    }
  } finally {
    execFileSync(join(bindir, 'pg_ctl'), ['-D', data, '-m', 'fast', '-w', 'stop'])
  }
})
