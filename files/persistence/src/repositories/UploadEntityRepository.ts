import { MikroORM }                  from '@mikro-orm/core'
import { Inject }                    from '@nestjs/common'
import { Injectable }                from '@nestjs/common'

import { Upload as Aggregate }       from '@files/domain'

import { Upload }                    from '../entities/index.js'
import { DomainEventPublisher }      from '../events/index.js'
import { UploadEntityNotFoundError } from './errors/upload-entity-not-found.error.js'

@Injectable()
export class UploadEntityRepository {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(DomainEventPublisher) private readonly publisher: DomainEventPublisher
  ) {}

  async getById(id: string): Promise<Aggregate> {
    const row = await this.orm.em.fork().findOne(Upload, { id })
    if (!row) throw new UploadEntityNotFoundError(id)
    return Object.assign(new Aggregate(id), {
      ownerId: row.ownerId,
      name: row.name,
      version: row.version,
      type: row.type,
      url: row.url,
      fields: row.fields,
    })
  }

  async save(root: Aggregate): Promise<void> {
    const em = this.orm.em.fork()
    if (root.isDeleted()) {
      await em.nativeDelete(Upload, { id: root.id })
    } else {
      const row = Object.assign(new Upload(), {
        id: root.id,
        ownerId: root.ownerId,
        name: root.name,
        version: root.version,
        type: root.type,
        url: root.url,
        fields: root.fields,
      })
      await em.persist(row).flush()
    }
    await root.pullDomainEvents().reduce(async (previous, event) => {
      await previous
      await this.publisher.publish(event)
    }, Promise.resolve())
  }
}
