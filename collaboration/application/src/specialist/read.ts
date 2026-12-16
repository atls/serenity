import type { Profiles } from '../ports/profiles.js'

export class ReadSpecialists {
  constructor(private readonly profiles: Profiles) {}

  async findAll(
    pager?: { offset?: number; take?: number } | null,
    filters?: { id?: Array<string> }
  ) {
    const take = pager?.take || 25
    const rows = await this.profiles.find(filters?.id, pager?.offset, pager ? take + 1 : undefined)
    return {
      rows: pager ? rows.slice(0, take) : rows,
      pageInfo: { hasNext: Boolean(pager && rows.length > take) },
    }
  }
}
