import { MikroORMConfigModule }    from '@atls/nestjs-mikro-orm-config'
import { PostgreSqlDriver }        from '@mikro-orm/postgresql'

import { Migration20261218000001 } from './migrations/Migration20261218000001.js'

export const databaseConfig = MikroORMConfigModule.register({
  driver: PostgreSqlDriver,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  migrationsTableName: 'profiles_mikro_orm_migrations',
  migrationsList: { Migration20261218000001 },
})
