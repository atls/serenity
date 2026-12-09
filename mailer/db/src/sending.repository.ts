import { MikroORM }   from '@mikro-orm/core'
import { Inject }     from '@nestjs/common'
import { Injectable } from '@nestjs/common'

import { Sending }    from './entities/Sending.js'

@Injectable()
export class SendingRepository {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async save(data: Pick<Sending, 'email' | 'payload' | 'template'>): Promise<Sending> {
    const em = this.orm.em.fork()
    const sending = Object.assign(new Sending(), data)
    await em.persist(sending).flush()
    return sending
  }

  async findOne(id: string): Promise<Sending> {
    return this.orm.em.fork().findOneOrFail(Sending, { id })
  }
}
