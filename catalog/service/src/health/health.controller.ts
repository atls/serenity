import { Controller }             from '@nestjs/common'
import { Get }                    from '@nestjs/common'
import { Inject }                 from '@nestjs/common'
import { HealthCheck }            from '@nestjs/terminus'
import { HealthCheckService }     from '@nestjs/terminus'
import { HealthIndicatorService } from '@nestjs/terminus'
import { firstValueFrom }         from 'rxjs'
import { from }                   from 'rxjs'
import { timeout }                from 'rxjs'

import { DatabaseStatus }         from '@catalog/persistence'

@Controller('health')
export class HealthController {
  constructor(
    @Inject(HealthCheckService) private readonly health: HealthCheckService,
    @Inject(HealthIndicatorService) private readonly indicators: HealthIndicatorService,
    @Inject(DatabaseStatus) private readonly database: DatabaseStatus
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
        const probe = this.indicators.check('database')
        try {
          const connected = await firstValueFrom(
            from(this.database.isConnected()).pipe(timeout(300))
          )
          return connected ? probe.up() : probe.down()
        } catch {
          return probe.down()
        }
      },
    ])
  }
}
