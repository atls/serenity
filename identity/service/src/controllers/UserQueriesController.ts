import { Controller }         from '@nestjs/common'

import { UserQueriesService } from '@identity/application'
import { GrpcMethod }         from '@nestjs/microservices'

@Controller()
export class UserQueriesController {
  constructor(private readonly userQueriesService: UserQueriesService) {}

  @GrpcMethod('IdentityService', 'getUsers')
  getProducts({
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
