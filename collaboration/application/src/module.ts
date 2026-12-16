import { Module }                          from '@nestjs/common'
import { ClientsModule }                   from '@nestjs/microservices'

import { PersistenceModule }               from '@collaboration/persistence'
import { ImageOwnershipModule }            from '@protos/files/images'
import { clientOptions as catalogOptions } from '@protos/catalog'
import { clientOptions }                   from '@protos/identity'

import { ProjectReplyCountHandler }        from './handlers/index.js'
import { RecalculateRatingHandler }        from './handlers/index.js'
import { SpecialistReviewCreatedHandler }  from './handlers/index.js'
import { KetoRelations }                   from './permissions/keto-relations.js'
import { OrderAccess }                     from './permissions/order-access.js'
import { PermissionSynchronizer }          from './permissions/permission-synchronizer.js'
import { ProfileRoles }                    from './permissions/profile-roles.js'
import { CategoryLookup }                  from './services/CategoryLookup.js'
import { CustomerQueriesService }          from './services/index.js'
import { CustomerService }                 from './services/index.js'
import { DiscussionQueriesService }        from './services/index.js'
import { DiscussionService }               from './services/index.js'
import { ProjectIdService }                from './services/index.js'
import { ProjectQueriesService }           from './services/index.js'
import { ProjectService }                  from './services/index.js'
import { ReplyQueriesService }             from './services/index.js'
import { ReplyService }                    from './services/index.js'
import { ReviewQueriesService }            from './services/index.js'
import { SpecialistQueriesService }        from './services/index.js'
import { SpecialistService }               from './services/index.js'
import { identityClient }                  from './permissions/profile-roles.js'
import { catalogClient }                   from './services/CategoryLookup.js'

@Module({
  imports: [
    ImageOwnershipModule,
    PersistenceModule,
    ClientsModule.register([
      { name: identityClient, ...clientOptions },
      { name: catalogClient, ...catalogOptions },
    ]),
  ],
  providers: [
    CategoryLookup,
    ProfileRoles,
    KetoRelations,
    OrderAccess,
    PermissionSynchronizer,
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
  exports: [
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
  ],
})
export class ApplicationModule {}
