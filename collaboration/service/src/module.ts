import { Module }                         from '@nestjs/common'
import { ClientsModule }                  from '@nestjs/microservices'

import { PermissionSynchronizer }         from '@collaboration/application'
import { Roles }                          from '@collaboration/application'
import { Relations }                      from '@collaboration/application'
import { Snapshots }                      from '@collaboration/application'
import { SpecialistReviewCreatedHandler } from '@collaboration/application'
import { ProjectReplyCountHandler }       from '@collaboration/application'
import { RecalculateRatingHandler }       from '@collaboration/application'
import { SpecialistQueriesService }       from '@collaboration/application'
import { CustomerQueriesService }         from '@collaboration/application'
import { SpecialistService }              from '@collaboration/application'
import { CustomerService }                from '@collaboration/application'
import { ProjectQueriesService }          from '@collaboration/application'
import { ProjectService }                 from '@collaboration/application'
import { ReplyQueriesService }            from '@collaboration/application'
import { ReplyService }                   from '@collaboration/application'
import { ReviewQueriesService }           from '@collaboration/application'
import { DiscussionService }              from '@collaboration/application'
import { DiscussionQueriesService }       from '@collaboration/application'
import { ProjectIdService }               from '@collaboration/application'
import { KetoRelations }                  from '@collaboration/permissions'
import { ProfileRoles }                   from '@collaboration/permissions'
import { PostgresSnapshot }               from '@collaboration/permissions'
import { PersistenceModule }              from '@collaboration/persistence'
import { identityClient }                 from '@collaboration/permissions'
import { clientOptions }                  from '@protos/identity'

import { CustomerController }             from './controllers/index.js'
import { CustomerQueriesController }      from './controllers/index.js'
import { DiscussionController }           from './controllers/index.js'
import { DiscussionQueriesController }    from './controllers/index.js'
import { ProjectController }              from './controllers/index.js'
import { ProjectQueriesController }       from './controllers/index.js'
import { ReplyController }                from './controllers/index.js'
import { ReplyQueriesController }         from './controllers/index.js'
import { ReviewQueriesController }        from './controllers/index.js'
import { SpecialistController }           from './controllers/index.js'
import { SpecialistQueriesController }    from './controllers/index.js'
import { PermissionSchedule }             from './permissions/schedule.js'

@Module({
  imports: [
    PersistenceModule,
    ClientsModule.register([{ name: identityClient, ...clientOptions }]),
  ],
  providers: [
    ProfileRoles,
    KetoRelations,
    PostgresSnapshot,
    { provide: Roles, useExisting: ProfileRoles },
    { provide: Relations, useExisting: KetoRelations },
    { provide: Snapshots, useExisting: PostgresSnapshot },
    {
      provide: PermissionSynchronizer,
      inject: [Snapshots, Roles, Relations],
      useFactory: (sources: Snapshots, roles: Roles, relations: Relations) =>
        new PermissionSynchronizer(sources, roles, relations),
    },
    PermissionSchedule,
    SpecialistReviewCreatedHandler,
    ProjectReplyCountHandler,
    RecalculateRatingHandler,
    SpecialistQueriesService,
    CustomerQueriesService,
    SpecialistService,
    CustomerService,
    ProjectQueriesService,
    ProjectService,
    ReplyQueriesService,
    ReplyService,
    ReviewQueriesService,
    DiscussionService,
    DiscussionQueriesService,
    ProjectIdService,
  ],

  controllers: [
    CustomerQueriesController,
    SpecialistQueriesController,
    SpecialistController,
    CustomerController,
    ProjectQueriesController,
    ProjectController,
    ReplyQueriesController,
    ReplyController,
    ReviewQueriesController,
    DiscussionController,
    DiscussionQueriesController,
  ],
})
export class ServiceModule {}
