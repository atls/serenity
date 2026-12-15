import type { MikroORM } from '@mikro-orm/core'

export async function migrate(orm: MikroORM): Promise<void> {
  const { tableName, transactional, allOrNothing } = orm.config.get('migrations')
  if (!tableName || !transactional || !allOrNothing) {
    throw new Error('Startup migrations require a tracking table and a single transaction')
  }

  const connection = orm.em.getConnection()
  await connection.transactional(
    async (transaction) => {
      await connection.execute(
        'select pg_advisory_xact_lock(hashtextextended(?, 0))',
        [tableName],
        'all',
        transaction
      )
      await orm.migrator.up({ transaction })
    },
    { isolationLevel: 'read committed' }
  )
}
