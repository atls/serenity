import { MikroORMConfigModule }    from '@atls/nestjs-mikro-orm-config'
import { PostgreSqlDriver }        from '@mikro-orm/postgresql'

import { Migration20261209000004 } from './migrations/Migration20261209000004.js'

export const createPortfolioDatabaseConfig = (env: Readonly<Record<string, string | undefined>>) =>
  MikroORMConfigModule.register({
    driver: PostgreSqlDriver,
    host: env.DB_HOST || 'db',
    port: Number(env.DB_PORT || 5432),
    database: env.DB_NAME || 'db',
    username: env.DB_USERNAME || 'postgres',
    password: env.DB_PASSWORD || 'password',
    migrationsTableName: 'portfolio_mikro_orm_migrations',
    migrationsList: { Migration20261209000004 },
  })

export const portfolioDatabaseConfig = createPortfolioDatabaseConfig(process.env)
