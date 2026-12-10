import { MikroORM }                from '@mikro-orm/core'
import { Inject }                  from '@nestjs/common'
import { Injectable }              from '@nestjs/common'

import { File as Aggregate }       from '@files/domain'

import { File }                    from '../entities/index.js'
import { DomainEventPublisher }    from '../events/index.js'
import { FileEntityNotFoundError } from './errors/file-entity-not-found.error.js'

@Injectable()
export class FileEntityRepository {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(DomainEventPublisher) private readonly publisher: DomainEventPublisher
  ) {}

  async getById(id: string): Promise<Aggregate> {
    const row = await this.orm.em.fork().findOne(File, { id })
    if (!row) throw new FileEntityNotFoundError(id)
    return Object.assign(new Aggregate(id), {
      name: row.name,
      version: row.version,
      type: row.type,
      url: row.url,
    })
  }

  async save(root: Aggregate): Promise<void> {
    const em = this.orm.em.fork()
    if (root.isDeleted()) {
      await em.nativeDelete(File, { id: root.id })
    } else {
      const row = (await em.findOne(File, { id: root.id })) ?? new File()
      Object.assign(row, {
        id: root.id,
        name: root.name,
        version: root.version,
        type: root.type,
        url: root.url,
      })
      await em.persist(row).flush()
    }
    await root.pullDomainEvents().reduce(async (previous, event) => {
      await previous
      await this.publisher.publish(event)
    }, Promise.resolve())
  }
}
