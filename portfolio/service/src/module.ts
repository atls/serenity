import { Module }               from '@nestjs/common'
import { ClientsModule }        from '@nestjs/microservices'

import { EditPortfolio }        from '@portfolio/application'
import { ReadPortfolio }        from '@portfolio/application'
import { PortfolioRepository }  from '@portfolio/persistence'
import { PersistenceModule }    from '@portfolio/persistence'
import { ImageOwnership }       from '@protos/files/images'
import { ImageOwnershipModule } from '@protos/files/images'
import { clientOptions }        from '@protos/identity'

import { PortfolioController }  from './controllers/index.js'
import { ProfileRoles }         from './infrastructure/identity.js'
import { identityClient }       from './infrastructure/identity.js'

@Module({
  imports: [
    PersistenceModule,
    ImageOwnershipModule,
    ClientsModule.register([{ name: identityClient, ...clientOptions }]),
  ],
  providers: [
    ProfileRoles,
    {
      provide: EditPortfolio,
      inject: [PortfolioRepository, ImageOwnership, ProfileRoles],
      useFactory: (entries: PortfolioRepository, images: ImageOwnership, roles: ProfileRoles) =>
        new EditPortfolio(entries, images, roles),
    },
    {
      provide: ReadPortfolio,
      inject: [PortfolioRepository],
      useFactory: (entries: PortfolioRepository) => new ReadPortfolio(entries),
    },
  ],
  controllers: [PortfolioController],
})
export class ServiceModule {}
