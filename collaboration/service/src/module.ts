import { Module }                          from '@nestjs/common'
import { APP_FILTER }                      from '@nestjs/core'
import { ClientsModule }                   from '@nestjs/microservices'

import { Images }                          from '@collaboration/application'
import { Categories }                      from '@collaboration/application'
import { OrderAccess }                     from '@collaboration/application'
import { PermissionSynchronizer }          from '@collaboration/application'
import { Roles }                           from '@collaboration/application'
import { Relations }                       from '@collaboration/application'
import { Snapshots }                       from '@collaboration/application'
import { SpecialistReviewCreatedHandler }  from '@collaboration/application'
import { ProjectReplyCountHandler }        from '@collaboration/application'
import { RecalculateRatingHandler }        from '@collaboration/application'
import { ReadSpecialists }                 from '@collaboration/application'
import { ReadCustomers }                   from '@collaboration/application'
import { ManageSpecialists }               from '@collaboration/application'
import { CustomerOrders }                  from '@collaboration/application'
import { ReadProjects }                    from '@collaboration/application'
import { ManageProjects }                  from '@collaboration/application'
import { ReadReplies }                     from '@collaboration/application'
import { SubmitReply }                     from '@collaboration/application'
import { ReplySelection }                  from '@collaboration/application'
import { ReplyMessages }                   from '@collaboration/application'
import { ReadReviews }                     from '@collaboration/application'
import { DirectMessages }                  from '@collaboration/application'
import { ReadDiscussions }                 from '@collaboration/application'
import { EditProjects }                    from '@collaboration/application'
import { KetoRelations }                   from '@collaboration/permissions'
import { ProfileRoles }                    from '@collaboration/permissions'
import { PostgresSnapshot }                from '@collaboration/permissions'
import { CustomerRepository }              from '@collaboration/persistence'
import { ProjectRepository }               from '@collaboration/persistence'
import { SpecialistRepository }            from '@collaboration/persistence'
import { PersistenceModule }               from '@collaboration/persistence'
import { ImageOwnership }                  from '@protos/files/images'
import { ImageOwnershipModule }            from '@protos/files/images'
import { identityClient }                  from '@collaboration/permissions'
import { clientOptions as catalogOptions } from '@protos/catalog'
import { clientOptions }                   from '@protos/identity'

import { CustomerController }              from './controllers/index.js'
import { DiscussionController }            from './controllers/index.js'
import { ProjectController }               from './controllers/index.js'
import { ReplyController }                 from './controllers/index.js'
import { ReviewController }                from './controllers/index.js'
import { SpecialistController }            from './controllers/index.js'
import { AccessDeniedFilter }              from './filters/access-denied.js'
import { CategoryLookup }                  from './infrastructure/catalog.js'
import { PermissionSchedule }              from './permissions/schedule.js'
import { catalogClient }                   from './infrastructure/catalog.js'

@Module({
  imports: [
    ImageOwnershipModule,
    PersistenceModule,
    ClientsModule.register([
      { name: catalogClient, ...catalogOptions },
      { name: identityClient, ...clientOptions },
    ]),
  ],
  providers: [
    { provide: Images, useExisting: ImageOwnership },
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
    {
      provide: ReadSpecialists,
      inject: [SpecialistRepository],
      useFactory: (profiles: SpecialistRepository) => new ReadSpecialists(profiles),
    },
    ReadCustomers,
    CategoryLookup,
    { provide: Categories, useExisting: CategoryLookup },
    {
      provide: ManageSpecialists,
      inject: [OrderAccess, CategoryLookup, SpecialistRepository],
      useFactory: (
        access: OrderAccess,
        categories: CategoryLookup,
        specialists: SpecialistRepository
      ) => new ManageSpecialists(access, categories, specialists),
    },
    CustomerOrders,
    {
      provide: ReadProjects,
      inject: [ProjectRepository, OrderAccess],
      useFactory: (projects: ProjectRepository, access: OrderAccess) =>
        new ReadProjects(projects, access),
    },
    ManageProjects,
    ReadReplies,
    SubmitReply,
    ReplyMessages,
    ReplySelection,
    ReadReviews,
    DirectMessages,
    ReadDiscussions,
    {
      provide: EditProjects,
      inject: [
        OrderAccess,
        CategoryLookup,
        Images,
        CustomerRepository,
        ProjectRepository,
        PermissionSynchronizer,
      ],
      useFactory: (
        access: OrderAccess,
        categories: CategoryLookup,
        images: Images,
        customers: CustomerRepository,
        projects: ProjectRepository,
        permissions: PermissionSynchronizer
      ) => new EditProjects(access, categories, images, customers, projects, permissions),
    },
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
