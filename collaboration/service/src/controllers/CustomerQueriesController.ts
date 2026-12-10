import { Inject }                 from '@nestjs/common'
import { Controller }             from '@nestjs/common'
import { GrpcMethod }             from '@nestjs/microservices'

import { CustomerQueriesService } from '@collaboration/application'

@Controller()
export class CustomerQueriesController {
  constructor(
    @Inject(CustomerQueriesService) private readonly customerService: CustomerQueriesService
  ) {}

  @GrpcMethod('CollaborationService', 'getCustomers')
  async getCustomers({ filters }: { filters?: Parameters<CustomerQueriesService['findAll']>[0] }) {
    return this.customerService.findAll(filters)
  }
}
