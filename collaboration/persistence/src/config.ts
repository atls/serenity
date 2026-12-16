import { MikroORMConfigModule }    from '@atls/nestjs-mikro-orm-config'
import { PostgreSqlDriver }        from '@mikro-orm/postgresql'

import { Migration20261209000005 } from './migrations/Migration20261209000005.js'
import { Migration20261216000001 } from './migrations/Migration20261216000001.js'

export const createCollaborationDatabaseConfig = (
  env: Readonly<Record<string, string | undefined>>
) =>
  MikroORMConfigModule.register({
    driver: PostgreSqlDriver,
    host: env.DB_HOST || 'localhost',
    port: Number(env.DB_PORT || 5432),
    database: env.DB_NAME || 'db',
    username: env.DB_USERNAME || 'postgres',
    password: env.DB_PASSWORD || 'password',
    migrationsTableName: 'collaboration_mikro_orm_migrations',
    migrationsList: { Migration20261209000005, Migration20261216000001 },
  })

export const collaborationDatabaseConfig = createCollaborationDatabaseConfig(process.env)
