import { TypesenseModule }            from '@atls/nestjs-typesense'
import { Module }                     from '@nestjs/common'
import { TerminusModule }             from '@nestjs/terminus'

import { SearchCollections }          from './config.js'
import { ProjectSearchController }    from './controllers/index.js'
import { SpecialistSearchController } from './controllers/index.js'
import { ProjectHandler }             from './handlers/project.js'
import { SpecialistUpdatedHandler }   from './handlers/specialist-updated.handler.js'
import { HealthController }           from './health/health.controller.js'
import { ProjectDataService }         from './services/index.js'
import { SpecialistDataService }      from './services/index.js'
import { options }                    from './config.js'
import { collections }                from './config.js'
import { sources }                    from './services/sources.js'

@Module({
  imports: [
    TerminusModule,
    sources,
    TypesenseModule.registerAsync({
      useFactory: () => ({
        ...options(process.env),
        mode: process.env.SERENITY_PROCESS === 'reindex' ? 'ensure' : 'verify',
      }),
    }),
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
    ProjectHandler,
  ],
})
export class ServiceModule {}
