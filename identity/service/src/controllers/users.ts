import { Controller } from '@nestjs/common'
import { GrpcMethod } from '@nestjs/microservices'

import { ReadUsers }  from '@identity/application'

@Controller()
export class UsersController {
  constructor(private readonly users: ReadUsers) {}

  @GrpcMethod('IdentityService', 'getUsers')
  async getUsers({
    pager,
    order,
    filters,
  }: {
    pager?: Parameters<ReadUsers['getUsers']>[0]
    order?: Parameters<ReadUsers['getUsers']>[1]
    filters?: Parameters<ReadUsers['getUsers']>[2]
  }) {
    return this.users.getUsers(pager, order, filters)
  }
}
