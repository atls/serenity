import type { OnModuleInit }             from '@nestjs/common'

import { MikroORMConfig }                from '@atls/nestjs-mikro-orm-config'
import { MikroORM }                      from '@mikro-orm/core'
import { MikroOrmModule }                from '@mikro-orm/nestjs'
import { PostgreSqlDriver }              from '@mikro-orm/postgresql'
import { Inject }                        from '@nestjs/common'
import { Module }                        from '@nestjs/common'

import { migrate }                       from '@serenity/postgres-migrations'

import { DatabaseStatus }                from './database-status.js'
import { DomainEventPublisher }          from './events/index.js'
import { CategoryEntityRepository }      from './repositories/index.js'
import { CategoryGroupEntityRepository } from './repositories/index.js'
import { catalogDatabaseConfig }         from './config.js'
import { categorySchema }                from './entities/index.js'
import { categoryGroupSchema }           from './entities/index.js'

@Module({
  imports: [
    MikroOrmModule.forRootAsync({
      driver: PostgreSqlDriver,
      imports: [catalogDatabaseConfig],
      inject: [MikroORMConfig],
      useFactory: (config: MikroORMConfig) => {
        const options = config.createMikroOrmOptions()
        return {
          ...options,
          entities: [categorySchema, categoryGroupSchema],
          registerRequestContext: false,
          migrations: { ...options.migrations, snapshot: false },
        }
      },
    }),
  ],
  providers: [
    DatabaseStatus,
    CategoryEntityRepository,
    CategoryGroupEntityRepository,
    DomainEventPublisher,
  ],
  exports: [DatabaseStatus, CategoryEntityRepository, CategoryGroupEntityRepository],
})
export class PersistenceModule implements OnModuleInit {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async onModuleInit(): Promise<void> {
    await migrate(this.orm)
  }
}
