import { Injectable }    from '@nestjs/common'
import { Configuration } from '@ory/kratos-client'
import { V0alpha2Api }   from '@ory/kratos-client'
import { Identity }      from '@ory/kratos-client'

@Injectable()
export class KratosService {
  private readonly publicClient

  private readonly adminClient

  constructor() {
    const publicUrl = process.env.KRATOS_PUBLIC_URL || 'http://kratos:4433'
    const adminUrl =
      process.env.KRATOS_ADMIN_URL || process.env.KRATOS_PUBLIC_URL || 'http://kratos:4434'
    this.publicClient = new V0alpha2Api(new Configuration({ basePath: publicUrl }))
    this.adminClient = new V0alpha2Api(new Configuration({ basePath: adminUrl }))
  }

  async getProfiles(perPage?: number, page?: number): Promise<Array<Identity>> {
    const profiles = await this.adminClient.adminListIdentities(perPage, page)

    return profiles.data
  }

  async deleteProfile(id: string): Promise<void> {
    await this.adminClient.adminDeleteIdentity(id)
  }

  async whoami(session: string): Promise<Identity> {
    const response = await this.publicClient.toSession(undefined, `ory_kratos_session=${session}`)

    return response.data.identity
  }

  async getProfile(id: string): Promise<Identity> {
    const response = await this.adminClient.adminGetIdentity(id)

    return response.data
  }
}
