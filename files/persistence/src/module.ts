import { MikroORMConfig }         from '@atls/nestjs-mikro-orm-config'
import { MikroORM }               from '@mikro-orm/core'
import { MikroOrmModule }         from '@mikro-orm/nestjs'
import { PostgreSqlDriver }       from '@mikro-orm/postgresql'
import { Module }                 from '@nestjs/common'
import { NestFactory }            from '@nestjs/core'

import { DomainEventPublisher }   from './events/index.js'
import { FileEntityRepository }   from './repositories/index.js'
import { UploadEntityRepository } from './repositories/index.js'
import { filesDatabaseConfig }    from './config.js'
import { fileSchema }             from './entities/index.js'
import { uploadSchema }           from './entities/index.js'

const database = MikroOrmModule.forRootAsync({
  driver: PostgreSqlDriver,
  imports: [filesDatabaseConfig],
  inject: [MikroORMConfig],
  useFactory: (config: MikroORMConfig) => {
    const options = config.createMikroOrmOptions()
    return {
      ...options,
      ensureDatabase: false,
      entities: [fileSchema, uploadSchema],
      registerRequestContext: false,
      migrations: { ...options.migrations, snapshot: false },
    }
  },
})

@Module({
  imports: [database],
  providers: [FileEntityRepository, UploadEntityRepository, DomainEventPublisher],
  exports: [FileEntityRepository, UploadEntityRepository],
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
