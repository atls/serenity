import { TypesenseModule }            from '@atls/nestjs-typesense'
import { Module }                     from '@nestjs/common'
import { TerminusModule }             from '@nestjs/terminus'

import { SearchCollections }          from './config.js'
import { HealthController }           from './controllers/health.js'
import { ProjectSearchController }    from './controllers/index.js'
import { SpecialistSearchController } from './controllers/index.js'
import { ProjectHandler }             from './handlers/project.js'
import { SpecialistHandler }          from './handlers/specialist.js'
import { ProjectIndex }               from './indexing/projects.js'
import { SpecialistIndex }            from './indexing/specialists.js'
import { options }                    from './config.js'
import { collections }                from './config.js'
import { sources }                    from './sources.js'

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
  providers: [{ provide: SearchCollections, useValue: collections }, ProjectIndex, SpecialistIndex],
  controllers: [
    HealthController,
    ProjectSearchController,
    SpecialistSearchController,
    SpecialistHandler,
    ProjectHandler,
  ],
})
export class ServiceModule {}
