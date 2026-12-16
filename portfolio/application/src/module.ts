import { Module }                  from '@nestjs/common'
import { ClientsModule }           from '@nestjs/microservices'

import { PersistenceModule }       from '@portfolio/persistence'
import { ImageOwnershipModule }    from '@protos/files/images'
import { clientOptions }           from '@protos/identity'

import { PortfolioQueriesService } from './services/index.js'
import { PortfolioService }        from './services/index.js'
import { SpecialistAccess }        from './services/SpecialistAccess.js'
import { identityClient }          from './services/SpecialistAccess.js'

@Module({
  imports: [
    ImageOwnershipModule,
    PersistenceModule,
    ClientsModule.register([{ name: identityClient, ...clientOptions }]),
  ],
  providers: [SpecialistAccess, PortfolioService, PortfolioQueriesService],
  exports: [PortfolioService, PortfolioQueriesService],
})
export class ApplicationModule {}
