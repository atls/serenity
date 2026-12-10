import 'reflect-metadata'

import type { NestMicroservice } from '@nestjs/microservices'
import type { collaboration }    from '@protos/interfaces'

import { randomUUID }            from 'node:crypto'

import { ClientsModule }         from '@nestjs/microservices'
import { Test }                  from '@nestjs/testing'
import { firstValueFrom }        from 'rxjs'

import { DomainEventPublisher }  from '@collaboration/persistence'
import { ServiceModule }         from '@collaboration/service/src/module'
import { clientOptions }         from '@protos/collaboration'
import { serverOptions }         from '@protos/collaboration'

describe('project reply', () => {
  let app: NestMicroservice
  let collaborationService: collaboration.CollaborationService

  beforeAll(async () => {
    const collaborationClientOptions: any = {
      name: 'client',
      ...clientOptions,
      options: {
        ...clientOptions.options,
        url: '0.0.0.0:50051',
      },
    }

    const module: any = await Test.createTestingModule({
      imports: [ServiceModule, ClientsModule.register([collaborationClientOptions])],
    })
      .overrideProvider(DomainEventPublisher)
      .useValue({ publish: async () => undefined })
      .compile()

    app = module.createNestMicroservice(serverOptions)

    await app.listen()

    collaborationService = app.get('client').getService('CollaborationService')
  })

  afterAll(async () => {
    await app.close()
  })

  it('create', async () => {
    const project = await collaborationService
      .createProject({
        customerId: randomUUID(),
        name: 'project',
        categoryId: randomUUID(),
        description: 'description',
        photos: [],
        address: 'address',
        beginningOfWork: 'soon',
        budget: 10,
        legalEntitiesOnly: false,
      })
      .toPromise()

    const { result: reply } = await firstValueFrom(
      collaborationService.addProjectReply({
        projectId: (project as any).result.id,
        specialistId: randomUUID(),
        message: 'message',
      })
    )

    expect((reply as any).id).toBeDefined()
  })
})
