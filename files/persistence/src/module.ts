import type { OnModuleInit }      from '@nestjs/common'

import { MikroORMConfig }         from '@atls/nestjs-mikro-orm-config'
import { MikroORM }               from '@mikro-orm/core'
import { MikroOrmModule }         from '@mikro-orm/nestjs'
import { PostgreSqlDriver }       from '@mikro-orm/postgresql'
import { Inject }                 from '@nestjs/common'
import { Module }                 from '@nestjs/common'

import { migrate }                from '@serenity/postgres-migrations'

import { DomainEventPublisher }   from './events/index.js'
import { FileEntityRepository }   from './repositories/index.js'
import { UploadEntityRepository } from './repositories/index.js'
import { filesDatabaseConfig }    from './config.js'
import { fileSchema }             from './entities/index.js'
import { uploadSchema }           from './entities/index.js'

@Module({
  imports: [
    MikroOrmModule.forRootAsync({
      driver: PostgreSqlDriver,
      imports: [filesDatabaseConfig],
      inject: [MikroORMConfig],
      useFactory: (config: MikroORMConfig) => {
        const options = config.createMikroOrmOptions()
        return {
          ...options,
          entities: [fileSchema, uploadSchema],
          registerRequestContext: false,
          migrations: { ...options.migrations, snapshot: false },
        }
      },
    }),
  ],
  providers: [FileEntityRepository, UploadEntityRepository, DomainEventPublisher],
  exports: [FileEntityRepository, UploadEntityRepository],
})
export class PersistenceModule implements OnModuleInit {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async onModuleInit(): Promise<void> {
    await migrate(this.orm)
  }
}
