import { Controller }         from '@nestjs/common'
import { GrpcMethod }         from '@nestjs/microservices'

import { UserQueriesService } from '@identity/application'

@Controller()
export class UserQueriesController {
  constructor(private readonly userQueriesService: UserQueriesService) {}

  @GrpcMethod('IdentityService', 'getUsers')
  async getProducts({
    pager,
    order,
    filters,
  }: {
    pager?: Parameters<UserQueriesService['getUsers']>[0]
    order?: Parameters<UserQueriesService['getUsers']>[1]
    filters?: Parameters<UserQueriesService['getUsers']>[2]
  }) {
    return this.userQueriesService.getUsers(pager, order, filters)
  }
}
