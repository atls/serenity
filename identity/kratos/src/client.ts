import type { Identity } from '@ory/kratos-client'

import { Injectable }    from '@nestjs/common'
import { Configuration } from '@ory/kratos-client'
import { IdentityApi }   from '@ory/kratos-client'

@Injectable()
export class KratosClient {
  private readonly adminClient

  constructor() {
    const adminUrl = process.env.KRATOS_ADMIN_URL
    if (!adminUrl) throw new Error('Missing KRATOS_ADMIN_URL')
    this.adminClient = new IdentityApi(new Configuration({ basePath: adminUrl }))
  }

  async getProfiles(perPage?: number, page?: number): Promise<Array<Identity>> {
    const profiles = await this.adminClient.listIdentities({ perPage, page })

    return profiles.data
  }
}
