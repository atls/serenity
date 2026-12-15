import type { OnModuleInit }    from '@nestjs/common'

import { MikroORMConfig }       from '@atls/nestjs-mikro-orm-config'
import { MikroORM }             from '@mikro-orm/core'
import { MikroOrmModule }       from '@mikro-orm/nestjs'
import { PostgreSqlDriver }     from '@mikro-orm/postgresql'
import { Inject }               from '@nestjs/common'
import { Module }               from '@nestjs/common'

import { migrate }              from '@serenity/postgres-migrations'

import { SendingRepository }    from './sending.repository.js'
import { mailerDatabaseConfig } from './config.js'
import { sendingSchema }        from './entities/Sending.js'

@Module({
  imports: [
    MikroOrmModule.forRootAsync({
      driver: PostgreSqlDriver,
      imports: [mailerDatabaseConfig],
      inject: [MikroORMConfig],
      useFactory: (config: MikroORMConfig) => {
        const options = config.createMikroOrmOptions()
        return {
          ...options,
          entities: [sendingSchema],
          registerRequestContext: false,
          migrations: { ...options.migrations, snapshot: false },
        }
      },
    }),
  ],
  providers: [SendingRepository],
  exports: [SendingRepository],
})
export class DbModule implements OnModuleInit {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async onModuleInit(): Promise<void> {
    await migrate(this.orm)
  }
}
