import { MikroORMConfigModule }    from '@atls/nestjs-mikro-orm-config'
import { PostgreSqlDriver }        from '@mikro-orm/postgresql'

import { Migration20261209000000 } from './migrations/Migration20261209000000.js'

export const createMailerDatabaseConfig = (env: Readonly<Record<string, string | undefined>>) =>
  MikroORMConfigModule.register({
    driver: PostgreSqlDriver,
    host: env.DB_HOST || 'db',
    port: Number(env.DB_PORT || 5432),
    database: env.DB_NAME || 'db',
    username: env.DB_USERNAME || 'postgres',
    password: env.DB_PASSWORD || 'password',
    migrationsTableName: 'mailer_mikro_orm_migrations',
    migrationsList: { Migration20261209000000 },
  })

export const mailerDatabaseConfig = createMailerDatabaseConfig(process.env)
