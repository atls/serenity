import type { OnModuleInit }  from '@nestjs/common'

import { MikroORMConfig }     from '@atls/nestjs-mikro-orm-config'
import { MikroORM }           from '@mikro-orm/core'
import { MikroOrmModule }     from '@mikro-orm/nestjs'
import { PostgreSqlDriver }   from '@mikro-orm/postgresql'
import { Inject }             from '@nestjs/common'
import { Module }             from '@nestjs/common'

import { migrate }            from '@serenity/postgres-migrations'

import { hitsDatabaseConfig } from './config.js'
import { activitySchema }     from './entities/index.js'
import { counterSchema }      from './entities/index.js'
import { viewSchema }         from './entities/index.js'

@Module({
  imports: [
    MikroOrmModule.forRootAsync({
      driver: PostgreSqlDriver,
      imports: [hitsDatabaseConfig],
      inject: [MikroORMConfig],
      useFactory: (config: MikroORMConfig) => {
        const options = config.createMikroOrmOptions()
        return {
          ...options,
          entities: [activitySchema, counterSchema, viewSchema],
          registerRequestContext: false,
          migrations: { ...options.migrations, snapshot: false },
        }
      },
    }),
  ],
})
export class PersistenceModule implements OnModuleInit {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async onModuleInit(): Promise<void> {
    await migrate(this.orm)
  }
}
