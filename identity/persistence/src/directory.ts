import type { Directory } from '@identity/application'
import type { Profile }   from '@identity/application'

import { MikroORM }       from '@mikro-orm/core'
import { Inject }         from '@nestjs/common'
import { Injectable }     from '@nestjs/common'

import { profiles }       from './profile.js'

const fields = ['identityId', 'type', 'firstName', 'lastName', 'photoId', 'website'] as const

@Injectable()
export class ProfileDirectory implements Directory {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async find(identityId: string): Promise<Profile | null> {
    return this.orm.em.fork().findOne(profiles, { identityId })
  }

  async batch(ids: ReadonlyArray<string>): Promise<ReadonlyArray<Profile>> {
    return this.orm.em.fork().find(profiles, { identityId: { $in: [...ids] } }, { fields })
  }

  async page(limit: number, after?: string): Promise<ReadonlyArray<Profile>> {
    return this.orm.em.fork().find(profiles, after ? { identityId: { $gt: after } } : {}, {
      fields,
      orderBy: { identityId: 'asc' },
      limit,
    })
  }
}
