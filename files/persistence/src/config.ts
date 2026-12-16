import { MikroORMConfigModule }    from '@atls/nestjs-mikro-orm-config'
import { PostgreSqlDriver }        from '@mikro-orm/postgresql'

import { Migration20261209000002 } from './migrations/Migration20261209000002.js'
import { Migration20261216000001 } from './migrations/Migration20261216000001.js'

export const createFilesDatabaseConfig = (env: Readonly<Record<string, string | undefined>>) =>
  MikroORMConfigModule.register({
    driver: PostgreSqlDriver,
    host: env.DB_HOST || 'db',
    port: Number(env.DB_PORT || 5432),
    database: env.DB_NAME || 'db',
    username: env.DB_USERNAME || 'postgres',
    password: env.DB_PASSWORD || 'password',
    migrationsTableName: 'files_mikro_orm_migrations',
    migrationsList: { Migration20261209000002, Migration20261216000001 },
  })

export const filesDatabaseConfig = createFilesDatabaseConfig(process.env)
