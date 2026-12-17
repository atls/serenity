import { MikroORMConfig }   from '@atls/nestjs-mikro-orm-config'
import { MikroORM }         from '@mikro-orm/core'
import { MikroOrmModule }   from '@mikro-orm/nestjs'
import { PostgreSqlDriver } from '@mikro-orm/postgresql'
import { Module }           from '@nestjs/common'
import { NestFactory }      from '@nestjs/core'

import { ProfileDirectory } from './directory.js'
import { databaseConfig }   from './config.js'
import { profiles }         from './profile.js'

const database = MikroOrmModule.forRootAsync({
  driver: PostgreSqlDriver,
  imports: [databaseConfig],
  inject: [MikroORMConfig],
  useFactory: (config: MikroORMConfig) => {
    const options = config.createMikroOrmOptions()
    return {
      ...options,
      ensureDatabase: false,
      entities: [profiles],
      registerRequestContext: false,
      migrations: { ...options.migrations, snapshot: false },
    }
  },
})

@Module({
  imports: [database],
  providers: [ProfileDirectory],
  exports: [ProfileDirectory],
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
