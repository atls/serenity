import { Module }            from '@nestjs/common'
import { TerminusModule }    from '@nestjs/terminus'

import { PersistenceModule } from '@catalog/persistence'

import { HealthController }  from './health.controller.js'

@Module({ imports: [PersistenceModule, TerminusModule], controllers: [HealthController] })
export class HealthModule {}
