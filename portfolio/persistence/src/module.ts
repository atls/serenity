import { MikroORMConfig }            from '@atls/nestjs-mikro-orm-config'
import { MikroORM }                  from '@mikro-orm/core'
import { MikroOrmModule }            from '@mikro-orm/nestjs'
import { PostgreSqlDriver }          from '@mikro-orm/postgresql'
import { Module }                    from '@nestjs/common'
import { NestFactory }               from '@nestjs/core'

import { DomainEventPublisher }      from './events/index.js'
import { PortfolioEntityRepository } from './repositories/index.js'
import { portfolioDatabaseConfig }   from './config.js'
import { portfolioSchema }           from './entities/index.js'

const database = MikroOrmModule.forRootAsync({
  driver: PostgreSqlDriver,
  imports: [portfolioDatabaseConfig],
  inject: [MikroORMConfig],
  useFactory: (config: MikroORMConfig) => {
    const options = config.createMikroOrmOptions()
    return {
      ...options,
      ensureDatabase: false,
      forceUndefined: false,
      entities: [portfolioSchema],
      registerRequestContext: false,
      migrations: { ...options.migrations, snapshot: false },
    }
  },
})

@Module({
  imports: [database],
  providers: [PortfolioEntityRepository, DomainEventPublisher],
  exports: [PortfolioEntityRepository],
})
export class PersistenceModule {
  static async migrate(): Promise<void> {
    const context = await NestFactory.createApplicationContext(database, { abortOnError: false })
    try {
      await context.get(MikroORM).migrator.up()
    } finally {
      await context.close()
    }
  }
}
