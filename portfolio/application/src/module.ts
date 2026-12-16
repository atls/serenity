import { Module }                  from '@nestjs/common'

import { PersistenceModule }       from '@portfolio/persistence'
import { ImageOwnershipModule }    from '@protos/files/images'

import { PortfolioQueriesService } from './services/index.js'
import { PortfolioService }        from './services/index.js'

@Module({
  imports: [ImageOwnershipModule, PersistenceModule],
  providers: [PortfolioService, PortfolioQueriesService],
  exports: [PortfolioService, PortfolioQueriesService],
})
export class ApplicationModule {}
