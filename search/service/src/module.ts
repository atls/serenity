import { TypesenseModule }              from '@atls/nestjs-typesense'
import { Module }                       from '@nestjs/common'
import { TerminusModule }               from '@nestjs/terminus'

import { SearchCollections }            from './config.js'
import { ProjectSearchController }      from './controllers/index.js'
import { SpecialistSearchController }   from './controllers/index.js'
import { ProjectCompletedHandler }      from './handlers/index.js'
import { ProjectCreatedHandler }        from './handlers/index.js'
import { ProjectPublishedHandler }      from './handlers/index.js'
import { ProjectReplyConfirmedHandler } from './handlers/index.js'
import { ProjectReplyRejectedHandler }  from './handlers/index.js'
import { ProjectUpdatedHandler }        from './handlers/index.js'
import { SpecialistUpdatedHandler }     from './handlers/index.js'
import { HealthController }             from './health/health.controller.js'
import { ProjectDataService }           from './services/index.js'
import { SpecialistDataService }        from './services/index.js'
import { options }                      from './config.js'
import { collections }                  from './config.js'

@Module({
  imports: [
    TerminusModule,
    TypesenseModule.registerAsync({ useFactory: () => options(process.env) }),
  ],
  providers: [
    { provide: SearchCollections, useValue: collections },
    ProjectDataService,
    SpecialistDataService,
  ],
  controllers: [
    HealthController,
    ProjectSearchController,
    SpecialistSearchController,
    SpecialistUpdatedHandler,
    ProjectUpdatedHandler,
    ProjectCompletedHandler,
    ProjectReplyConfirmedHandler,
    ProjectReplyRejectedHandler,
    ProjectCreatedHandler,
    ProjectPublishedHandler,
  ],
})
export class ServiceModule {}
