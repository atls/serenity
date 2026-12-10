import { Controller }     from '@nestjs/common'
import { Inject }         from '@nestjs/common'
import { GrpcMethod }     from '@nestjs/microservices'

import { CounterService } from '@hits/queries'

@Controller()
export class CounterQueriesController {
  constructor(@Inject(CounterService) private readonly counterService: CounterService) {}

  @GrpcMethod('HitsService', 'getCounters')
  getCounters({ filters }: { filters?: { id?: string[] } }) {
    return this.counterService.findAll(filters)
  }
}
