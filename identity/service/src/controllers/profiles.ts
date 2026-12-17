import type { identity } from '@protos/interfaces'

import { Controller }    from '@nestjs/common'
import { GrpcMethod }    from '@nestjs/microservices'
import { RpcException }  from '@nestjs/microservices'
import { status }        from '@grpc/grpc-js'

import { ReadProfiles }  from '@identity/application'

const defaultPageSize = 24
const maxPageSize = 100
const maxBatchSize = 1000

@Controller()
export class ProfilesController {
  constructor(private readonly profiles: ReadProfiles) {}

  @GrpcMethod('IdentityService', 'getOwnProfile')
  async own({ identityId }: identity.GetOwnProfileRequest) {
    if (!identityId?.trim())
      throw new RpcException({ code: status.INVALID_ARGUMENT, message: 'Missing identityId' })
    return this.profiles.own(identityId)
  }

  @GrpcMethod('IdentityService', 'getUsers')
  async list({ filters, pager, after, order }: identity.GetUsersRequest) {
    if (order || pager?.offset)
      throw new RpcException({ code: status.INVALID_ARGUMENT, message: 'Use the identity cursor' })
    if (filters) {
      const ids = filters.id ?? []
      if (ids.length > maxBatchSize || after || pager?.take)
        throw new RpcException({ code: status.INVALID_ARGUMENT, message: 'Invalid identity batch' })
      return { rows: await this.profiles.batch(ids), pageInfo: { hasNext: false } }
    }
    const take = pager?.take ?? defaultPageSize
    if (!Number.isInteger(take) || take < 1 || take > maxPageSize)
      throw new RpcException({ code: status.INVALID_ARGUMENT, message: 'Invalid page size' })
    return this.profiles.page(take, after ?? undefined)
  }
}
