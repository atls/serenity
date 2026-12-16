import type { Identity }         from '@ory/kratos-client'
import type { JsonPatch }        from '@ory/kratos-client'

import { Injectable }            from '@nestjs/common'
import { UnauthorizedException } from '@nestjs/common'
import { Configuration }         from '@ory/kratos-client'
import { FrontendApi }           from '@ory/kratos-client'
import { IdentityApi }           from '@ory/kratos-client'

@Injectable()
export class KratosService {
  private readonly publicClient

  private readonly adminClient

  constructor() {
    const publicUrl = process.env.KRATOS_PUBLIC_URL || 'http://kratos:4433'
    const adminUrl = process.env.KRATOS_ADMIN_URL || 'http://kratos:4434'
    this.publicClient = new FrontendApi(new Configuration({ basePath: publicUrl }))
    this.adminClient = new IdentityApi(new Configuration({ basePath: adminUrl }))
  }

  async getProfiles(perPage?: number, page?: number): Promise<Array<Identity>> {
    const profiles = await this.adminClient.listIdentities({ perPage, page })

    return profiles.data
  }

  async deleteProfile(id: string): Promise<void> {
    await this.adminClient.deleteIdentity({ id })
  }

  async whoami(session: string): Promise<Identity> {
    const { data } = await this.publicClient.toSession({ cookie: `ory_kratos_session=${session}` })
    if (!data.identity) throw new UnauthorizedException('Kratos session has no identity')

    return data.identity
  }

  async getProfile(id: string): Promise<Identity> {
    const response = await this.adminClient.getIdentity({ id })

    return response.data
  }

  async saveProfile(identity: Identity, changes: Record<string, unknown>): Promise<Identity> {
    const metadata: unknown = identity.metadata_public
    const jsonPatch: Array<JsonPatch> = []
    const add = (path: string, value: unknown) => {
      jsonPatch.push({ op: 'add', path, value })
    }
    if (!metadata || typeof metadata !== 'object') {
      add('/metadata_public', { profile: changes })
    } else if (
      !('profile' in metadata) ||
      !metadata.profile ||
      typeof metadata.profile !== 'object'
    ) {
      add('/metadata_public/profile', changes)
    } else {
      for (const [field, value] of Object.entries(changes)) {
        const path = `/metadata_public/profile/${field}`
        const previous: unknown = Reflect.get(metadata.profile, field)
        if (previous && typeof previous === 'object' && value && typeof value === 'object') {
          for (const [key, item] of Object.entries(value)) {
            add(`${path}/${key}`, item)
          }
        } else {
          add(path, value)
        }
      }
    }
    const { data } = await this.adminClient.patchIdentity({
      id: identity.id,
      jsonPatch,
    })
    return data
  }
}
