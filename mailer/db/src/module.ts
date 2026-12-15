import { MikroORMConfig }       from '@atls/nestjs-mikro-orm-config'
import { MikroORM }             from '@mikro-orm/core'
import { MikroOrmModule }       from '@mikro-orm/nestjs'
import { PostgreSqlDriver }     from '@mikro-orm/postgresql'
import { Module }               from '@nestjs/common'
import { NestFactory }          from '@nestjs/core'

import { SendingRepository }    from './sending.repository.js'
import { mailerDatabaseConfig } from './config.js'
import { sendingSchema }        from './entities/Sending.js'

const database = MikroOrmModule.forRootAsync({
  driver: PostgreSqlDriver,
  imports: [mailerDatabaseConfig],
  inject: [MikroORMConfig],
  useFactory: (config: MikroORMConfig) => {
    const options = config.createMikroOrmOptions()
    return {
      ...options,
      ensureDatabase: false,
      entities: [sendingSchema],
      registerRequestContext: false,
      migrations: { ...options.migrations, snapshot: false },
    }
  },
})

@Module({
  imports: [database],
  providers: [SendingRepository],
  exports: [SendingRepository],
})
export class DbModule {
  static async migrate(): Promise<void> {
    const context = await NestFactory.createApplicationContext(database, { abortOnError: false })
    try {
      await context.get(MikroORM).migrator.up()
    } finally {
      await context.close()
    }
  }
}
