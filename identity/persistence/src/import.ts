import type { Profile }      from '@identity/application'

import { MikroORM }          from '@mikro-orm/core'
import { NestFactory }       from '@nestjs/core'

import { PersistenceModule } from './module.js'
import { profiles }          from './profile.js'

const batchSize = 100

export async function importProfiles(source: AsyncIterable<Profile>) {
  const app = await NestFactory.createApplicationContext(PersistenceModule, { abortOnError: false })
  try {
    const orm = app.get(MikroORM)
    const batch: Array<Profile> = []
    const flush = async () => {
      if (!batch.length) return
      await orm.em.fork().upsertMany(profiles, batch, {
        onConflictFields: ['identityId'],
        onConflictAction: 'ignore',
      })
      batch.length = 0
    }
    for await (const profile of source) {
      batch.push(profile)
      if (batch.length === batchSize) await flush()
    }
    await flush()
  } finally {
    await app.close()
  }
}
