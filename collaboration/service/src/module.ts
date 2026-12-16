import { Module }                         from '@nestjs/common'
import { APP_FILTER }                     from '@nestjs/core'
import { ClientsModule }                  from '@nestjs/microservices'

import { ReadCustomers }                  from '@collaboration/application/customer'
import { DirectMessages }                 from '@collaboration/application/discussion'
import { ReadDiscussions }                from '@collaboration/application/discussion'
import { OrderAccess }                    from '@collaboration/application/permissions'
import { PermissionSynchronizer }         from '@collaboration/application/permissions'
import { Roles }                          from '@collaboration/application/permissions/ports'
import { Relations }                      from '@collaboration/application/permissions/ports'
import { Snapshots }                      from '@collaboration/application/permissions/ports'
import { ProjectReplyCountHandler }       from '@collaboration/application/project'
import { ProjectLifecycle }               from '@collaboration/application/project'
import { ReadProjects }                   from '@collaboration/application/project'
import { EditProjects }                   from '@collaboration/application/project'
import { SelectSpecialist }               from '@collaboration/application/project'
import { ReadReplies }                    from '@collaboration/application/reply'
import { SubmitReply }                    from '@collaboration/application/reply'
import { ReplySelection }                 from '@collaboration/application/reply'
import { ReplyMessages }                  from '@collaboration/application/reply'
import { ReadReviews }                    from '@collaboration/application/review'
import { SpecialistReviewCreatedHandler } from '@collaboration/application/specialist'
import { RecalculateRatingHandler }       from '@collaboration/application/specialist'
import { ReadSpecialists }                from '@collaboration/application/specialist'
import { ManageSpecialists }              from '@collaboration/application/specialist'
import { KetoRelations }                  from '@collaboration/permissions'
import { ProfileRoles }                   from '@collaboration/permissions'
import { PostgresSnapshot }               from '@collaboration/permissions'
import { ProjectRepository }              from '@collaboration/persistence'
import { CustomerRepository }             from '@collaboration/persistence'
import { ReplyRepository }                from '@collaboration/persistence'
import { ReviewRepository }               from '@collaboration/persistence'
import { PersistenceModule }              from '@collaboration/persistence'
import { identityClient }                 from '@collaboration/permissions'
import { clientOptions }                  from '@protos/identity'

import { CustomerController }             from './controllers/index.js'
import { DiscussionController }           from './controllers/index.js'
import { ProjectController }              from './controllers/index.js'
import { ReplyController }                from './controllers/index.js'
import { ReviewController }               from './controllers/index.js'
import { SpecialistController }           from './controllers/index.js'
import { AccessDeniedFilter }             from './filters/access-denied.js'
import { PermissionSchedule }             from './permissions/schedule.js'

@Module({
  imports: [
    PersistenceModule,
    ClientsModule.register([{ name: identityClient, ...clientOptions }]),
  ],
  providers: [
    OrderAccess,
    { provide: APP_FILTER, useClass: AccessDeniedFilter },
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
    ReadSpecialists,
    ReadCustomers,
    ManageSpecialists,
    {
      provide: ProjectLifecycle,
      inject: [
        OrderAccess,
        PermissionSynchronizer,
        CustomerRepository,
        ProjectRepository,
        ReplyRepository,
        ReviewRepository,
      ],
      useFactory: (
        access: OrderAccess,
        permissions: PermissionSynchronizer,
        customers: CustomerRepository,
        projects: ProjectRepository,
        replies: ReplyRepository,
        reviews: ReviewRepository
      ) => new ProjectLifecycle(access, permissions, customers, projects, replies, reviews),
    },
    ReadProjects,
    {
      provide: EditProjects,
      inject: [OrderAccess, ProjectRepository],
      useFactory: (access: OrderAccess, projects: ProjectRepository) =>
        new EditProjects(access, projects),
    },
    {
      provide: SelectSpecialist,
      inject: [OrderAccess, PermissionSynchronizer, ProjectRepository, ReplyRepository],
      useFactory: (
        access: OrderAccess,
        permissions: PermissionSynchronizer,
        projects: ProjectRepository,
        replies: ReplyRepository
      ) => new SelectSpecialist(access, permissions, projects, replies),
    },
    ReadReplies,
    SubmitReply,
    ReplyMessages,
    ReplySelection,
    ReadReviews,
    DirectMessages,
    ReadDiscussions,
  ],

  controllers: [
    SpecialistController,
    CustomerController,
    ProjectController,
    ReplyController,
    ReviewController,
    DiscussionController,
  ],
})
export class ServiceModule {}
