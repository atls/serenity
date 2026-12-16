import { MikroORM }      from '@mikro-orm/core'
import { Inject }        from '@nestjs/common'
import { Injectable }    from '@nestjs/common'

import { ProjectStatus } from '@collaboration/domain'
import { Project }       from '@collaboration/persistence'

import { OrderAccess }   from '../permissions/order-access.js'

@Injectable()
export class ProjectQueriesService {
  constructor(
    @Inject(MikroORM) private readonly orm: MikroORM,
    @Inject(OrderAccess) private readonly access: OrderAccess
  ) {}

  async findAll(
    pager?: { offset?: number; take?: number } | null,
    filters?: { id?: Array<string>; customerId?: Array<string> },
    user?: string
  ) {
    const privateList = Boolean(
      user && filters?.customerId?.length === 1 && filters.customerId[0] === user
    )
    const records = await this.orm.em.fork().find(
      Project,
      {
        ...(privateList ? {} : { status: { $ne: ProjectStatus.draft } }),
        ...(filters?.id?.length ? { id: { $in: filters.id } } : {}),
        ...(filters?.customerId?.length ? { customerId: { $in: filters.customerId } } : {}),
      },
      { ...(pager ? { offset: pager.offset || 0, limit: (pager.take || 25) + 1 } : {}) }
    )
    const allowed = await Promise.all(
      records.map(
        async (row) =>
          row.status !== ProjectStatus.draft ||
          Boolean(
            user &&
            (await this.access.role(user, 'customer')) &&
            (await this.access.project(user, row, 'edit'))
          )
      )
    )
    const rows = records
      .filter((_, index) => allowed[index])
      .map((row) => ({
        ...row,
        publicationDate: row.publicationDate?.getTime() ?? null,
      }))
    return { rows, pageInfo: { hasNext: pager ? rows.length > (pager.take || 25) : false } }
  }
}
