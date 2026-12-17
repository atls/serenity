import { Module }             from '@nestjs/common'

import { ReadProfiles }       from '@identity/application'
import { PersistenceModule }  from '@identity/persistence'
import { ProfileDirectory }   from '@identity/persistence'

import { ProfilesController } from './controllers/profiles.js'

@Module({
  imports: [PersistenceModule],
  providers: [
    {
      provide: ReadProfiles,
      inject: [ProfileDirectory],
      useFactory: (directory: ProfileDirectory) => new ReadProfiles(directory),
    },
  ],
  controllers: [ProfilesController],
})
export class ServiceModule {}
