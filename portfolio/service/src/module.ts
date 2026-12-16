import { Module }                     from '@nestjs/common'

import { EditPortfolio }              from '@portfolio/application'
import { ReadPortfolio }              from '@portfolio/application'
import { PortfolioRepository }        from '@portfolio/persistence'
import { PersistenceModule }          from '@portfolio/persistence'
import { ImageOwnership }             from '@protos/files/images'
import { ImageOwnershipModule }       from '@protos/files/images'

import { PortfolioController }        from './controllers/index.js'
import { PortfolioQueriesController } from './controllers/index.js'

@Module({
  imports: [PersistenceModule, ImageOwnershipModule],
  providers: [
    {
      provide: EditPortfolio,
      inject: [PortfolioRepository, ImageOwnership],
      useFactory: (entries: PortfolioRepository, images: ImageOwnership) =>
        new EditPortfolio(entries, images),
    },
    {
      provide: ReadPortfolio,
      inject: [PortfolioRepository],
      useFactory: (entries: PortfolioRepository) => new ReadPortfolio(entries),
    },
  ],
  controllers: [PortfolioController, PortfolioQueriesController],
})
export class ServiceModule {}
