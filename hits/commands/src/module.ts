import { Module }               from '@nestjs/common'

import { PersistenceModule }    from '@hits/persistence'

import { TrackActivityService } from './services/index.js'
import { TrackService }         from './services/index.js'

@Module({
  imports: [PersistenceModule],
  providers: [TrackService, TrackActivityService],
  exports: [TrackService, TrackActivityService],
})
export class CommandsModule {}
