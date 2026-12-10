import { Module }            from '@nestjs/common'

import { PersistenceModule } from '@hits/persistence'

import { ActivityService }   from './services/index.js'
import { CounterService }    from './services/index.js'

@Module({
  imports: [PersistenceModule],
  providers: [CounterService, ActivityService],
  exports: [CounterService, ActivityService],
})
export class QueriesModule {}
