import { Controller } from '@nestjs/common'
import { GrpcMethod } from '@nestjs/microservices'

import { ReadUsers }  from '@identity/application'

@Controller()
export class UsersController {
  constructor(private readonly read: ReadUsers) {}

  @GrpcMethod('IdentityService', 'getUsers')
  async getUsers({
    pager,
    filters,
  }: {
    pager?: { offset?: number; take?: number }
    filters?: { id?: Array<string> }
  }) {
    return this.read.execute(pager, filters)
  }
}
