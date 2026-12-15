import { MikroORMConfig }                from '@atls/nestjs-mikro-orm-config'
import { MikroORM }                      from '@mikro-orm/core'
import { MikroOrmModule }                from '@mikro-orm/nestjs'
import { PostgreSqlDriver }              from '@mikro-orm/postgresql'
import { Module }                        from '@nestjs/common'
import { NestFactory }                   from '@nestjs/core'

import { DatabaseStatus }                from './database-status.js'
import { DomainEventPublisher }          from './events/index.js'
import { CategoryEntityRepository }      from './repositories/index.js'
import { CategoryGroupEntityRepository } from './repositories/index.js'
import { catalogDatabaseConfig }         from './config.js'
import { categorySchema }                from './entities/index.js'
import { categoryGroupSchema }           from './entities/index.js'

const database = MikroOrmModule.forRootAsync({
  driver: PostgreSqlDriver,
  imports: [catalogDatabaseConfig],
  inject: [MikroORMConfig],
  useFactory: (config: MikroORMConfig) => {
    const options = config.createMikroOrmOptions()
    return {
      ...options,
      ensureDatabase: false,
      entities: [categorySchema, categoryGroupSchema],
      registerRequestContext: false,
      migrations: { ...options.migrations, snapshot: false },
    }
  },
})

@Module({
  imports: [database],
  providers: [
    DatabaseStatus,
    CategoryEntityRepository,
    CategoryGroupEntityRepository,
    DomainEventPublisher,
  ],
  exports: [DatabaseStatus, CategoryEntityRepository, CategoryGroupEntityRepository],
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
