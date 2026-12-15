import type { OnModuleInit }         from '@nestjs/common'

import { MikroORMConfig }            from '@atls/nestjs-mikro-orm-config'
import { MikroORM }                  from '@mikro-orm/core'
import { MikroOrmModule }            from '@mikro-orm/nestjs'
import { PostgreSqlDriver }          from '@mikro-orm/postgresql'
import { Inject }                    from '@nestjs/common'
import { Module }                    from '@nestjs/common'

import { migrate }                   from '@serenity/postgres-migrations'

import { DomainEventPublisher }      from './events/index.js'
import { PortfolioEntityRepository } from './repositories/index.js'
import { portfolioDatabaseConfig }   from './config.js'
import { portfolioSchema }           from './entities/index.js'

@Module({
  imports: [
    MikroOrmModule.forRootAsync({
      driver: PostgreSqlDriver,
      imports: [portfolioDatabaseConfig],
      inject: [MikroORMConfig],
      useFactory: (config: MikroORMConfig) => {
        const options = config.createMikroOrmOptions()
        return {
          ...options,
          forceUndefined: false,
          entities: [portfolioSchema],
          registerRequestContext: false,
          migrations: { ...options.migrations, snapshot: false },
        }
      },
    }),
  ],
  providers: [PortfolioEntityRepository, DomainEventPublisher],
  exports: [PortfolioEntityRepository],
})
export class PersistenceModule implements OnModuleInit {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async onModuleInit(): Promise<void> {
    await migrate(this.orm)
  }
}
