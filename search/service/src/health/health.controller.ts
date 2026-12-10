import { Controller }             from '@nestjs/common'
import { Get }                    from '@nestjs/common'
import { Inject }                 from '@nestjs/common'
import { ElasticsearchService }   from '@nestjs/elasticsearch'
import { HealthCheck }            from '@nestjs/terminus'
import { HealthCheckService }     from '@nestjs/terminus'
import { HealthIndicatorService } from '@nestjs/terminus'

@Controller('health')
export class HealthController {
  constructor(
    @Inject(HealthCheckService) private readonly health: HealthCheckService,
    @Inject(HealthIndicatorService) private readonly indicators: HealthIndicatorService,
    @Inject(ElasticsearchService) private readonly elastic: ElasticsearchService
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
        const probe = this.indicators.check('elasticsearch')
        try {
          await this.elastic.ping({}, { requestTimeout: 300, maxRetries: 0 })
          return probe.up()
        } catch {
          return probe.down()
        }
      },
    ])
  }
}
