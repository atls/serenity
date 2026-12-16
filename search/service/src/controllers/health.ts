import { TypesenseCollections }   from '@atls/nestjs-typesense'
import { Controller }             from '@nestjs/common'
import { Get }                    from '@nestjs/common'
import { Inject }                 from '@nestjs/common'
import { HealthCheck }            from '@nestjs/terminus'
import { HealthCheckService }     from '@nestjs/terminus'
import { HealthIndicatorService } from '@nestjs/terminus'

import { SearchCollections }      from '../config.js'

@Controller('health')
export class HealthController {
  constructor(
    @Inject(HealthCheckService) private readonly health: HealthCheckService,
    @Inject(HealthIndicatorService) private readonly indicators: HealthIndicatorService,
    @Inject(TypesenseCollections) private readonly typesense: TypesenseCollections,
    @Inject(SearchCollections) private readonly collections: SearchCollections
  ) {}

  @Get('alive')
  @HealthCheck()
  async alive() {
    return this.health.check([])
  }

  @Get('ready')
  @HealthCheck()
  async ready() {
    return this.health.check([
      async () => {
        const probe = this.indicators.check('typesense')
        try {
          await this.typesense.ready(async (client) => {
            await Promise.all(
              [this.collections.projects, this.collections.specialists].map(async (name) =>
                client.collections(name).documents().search({ q: '*', per_page: 0 }))
            )
          })
          return probe.up()
        } catch {
          return probe.down()
        }
      },
    ])
  }
}
