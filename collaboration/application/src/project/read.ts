import type { OrderAccess } from '../permissions/order-access.js'
import type { ProjectList } from '../ports/project-list.js'

import { ProjectStatus }    from '@collaboration/domain'

import { visiblePage }      from '../pagination/visible-page.js'

export class ReadProjects {
  constructor(
    private readonly projects: ProjectList,
    private readonly access: OrderAccess
  ) {}

  async findAll(
    pager?: { offset?: number; take?: number } | null,
    filters?: { id?: Array<string>; customerId?: Array<string> },
    user?: string
  ) {
    const includeDrafts = Boolean(
      user && filters?.customerId?.length === 1 && filters.customerId[0] === user
    )
    return visiblePage(pager, async (batch) => {
      const records = await this.projects.list(filters ?? {}, includeDrafts, batch)
      const allowed = await Promise.all(
        records.map(
          async (row) =>
            row.status !== ProjectStatus.draft ||
            Boolean(
              includeDrafts &&
              user &&
              (await this.access.role(user, 'customer')) &&
              (await this.access.project(user, row, 'edit'))
            )
        )
      )
      return { visible: records.filter((_, index) => allowed[index]), scanned: records.length }
    })
  }
}
