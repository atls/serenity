import { MikroORM }   from '@mikro-orm/core'
import { Inject }     from '@nestjs/common'
import { Injectable } from '@nestjs/common'

@Injectable()
export class DatabaseStatus {
  constructor(@Inject(MikroORM) private readonly orm: MikroORM) {}

  async isConnected(): Promise<boolean> {
    await this.orm.em.getConnection().execute('select 1 from category, category_group limit 0')
    return true
  }
}
